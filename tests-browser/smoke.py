"""Teste de fumaça da Alcavo (Playwright Python, API síncrona).

Uso:   npm run build && python -P tests-browser/smoke.py
Servidor: usa SMOKE_URL se definida; senão usa http://127.0.0.1:4173 se já estiver no ar;
senão sobe `node scripts/serve.mjs` por conta própria e encerra no fim.
"""
import os
import socket
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
PORTA_PADRAO = 4173
falhas = []


def check(nome, ok, detalhe=""):
    print(("PASS " if ok else "FAIL ") + nome + (f" -> {detalhe}" if detalhe and not ok else ""))
    if not ok:
        falhas.append(nome)


def no_ar(url):
    try:
        with urllib.request.urlopen(url, timeout=2) as r:
            return r.status == 200
    except Exception:
        return False


def porta_livre():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def iniciar_servidor():
    """Devolve (url, processo_ou_None)."""
    url = os.environ.get("SMOKE_URL")
    if url:
        return url.rstrip("/") + "/", None
    padrao = f"http://127.0.0.1:{PORTA_PADRAO}/"
    if no_ar(padrao):
        return padrao, None
    if not (RAIZ / "out" / "index.html").exists():
        sys.exit("Pasta out/ ausente. Execute npm run build antes do teste.")
    porta = porta_livre()
    proc = subprocess.Popen(["node", "scripts/serve.mjs"], cwd=RAIZ, env={**os.environ, "PORT": str(porta)},
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    url = f"http://127.0.0.1:{porta}/"
    for _ in range(100):
        if no_ar(url):
            return url, proc
        time.sleep(0.1)
    proc.kill()
    sys.exit("O servidor local não respondeu.")


def rodar_cenario(browser, base, nome, **opcoes):
    context = browser.new_context(**opcoes)
    page = context.new_page()
    erros = []
    page.on("pageerror", lambda e: erros.append("pageerror: " + str(e)))
    page.on("console", lambda m: erros.append("console: " + m.text) if m.type == "error" else None)
    resp = page.goto(base, wait_until="load")
    check(f"[{nome}] status 200", resp is not None and resp.status == 200, getattr(resp, "status", None))
    page.wait_for_function("() => document.querySelectorAll('h1').length > 0")
    check(f"[{nome}] título presente", bool(page.title().strip()), repr(page.title()))
    check(f"[{nome}] exatamente um H1", page.locator("h1").count() == 1, page.locator("h1").count())
    links = page.eval_on_selector_all(
        "a[href*='wa.me'], a[href*='whatsapp.com']", "els => els.map(e => e.href)")
    check(f"[{nome}] há link do WhatsApp", len(links) > 0)
    ruins = [h for h in links if not (h.startswith("https://wa.me/") or h.startswith("https://api.whatsapp.com"))]
    check(f"[{nome}] links do WhatsApp válidos", not ruins, ruins[:2])

    # Interação principal: abrir uma pergunta do FAQ (a 3ª começa fechada).
    botao = page.locator("#faq button.t-acc-head").nth(2)
    botao.scroll_into_view_if_needed()
    antes = botao.get_attribute("aria-expanded")
    botao.click()
    page.wait_for_function(
        "() => document.querySelectorAll('#faq button.t-acc-head')[2].getAttribute('aria-expanded') === 'true'")
    painel_id = botao.get_attribute("aria-controls")
    page.wait_for_function(
        "(id) => { const p = document.getElementById(id); return p && !p.inert && p.getBoundingClientRect().height > 0; }",
        arg=painel_id)
    check(f"[{nome}] FAQ abre a pergunta", antes == "false" and botao.get_attribute("aria-expanded") == "true")

    check(f"[{nome}] sem erros de console/pageerror", not erros, erros[:3])
    context.close()


def main():
    base, proc = iniciar_servidor()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            rodar_cenario(browser, base, "desktop 1440x900", viewport={"width": 1440, "height": 900})
            rodar_cenario(browser, base, "celular 390x844 toque", viewport={"width": 390, "height": 844},
                          has_touch=True, is_mobile=True)
            rodar_cenario(browser, base, "movimento reduzido", viewport={"width": 1440, "height": 900},
                          reduced_motion="reduce")
            browser.close()
    finally:
        if proc:
            proc.terminate()
    print("\n" + ("FALHOU: " + ", ".join(falhas) if falhas else "Tudo certo."))
    sys.exit(1 if falhas else 0)


if __name__ == "__main__":
    main()

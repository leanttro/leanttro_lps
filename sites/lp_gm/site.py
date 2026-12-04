"""Manifesto do site lp_gm — GM Óculos.
Home (LP) + um único template de produto. Os produtos são cadastrados no painel (aba Produtos).
Slots abaixo: imagens fixas que o cliente troca em "Imagens do site".
"""
META = {"nome": "GM Óculos", "icones": []}
SLOTS = {
    "logo":    {"nome": "Logo (cabeçalho)", "max": 600, "svg": True, "dica": "PNG/WebP transparente ou SVG, dourado. Ideal 400x200 px."},
    "hero":    {"nome": "Fundo do topo (home)", "max": 1920, "svg": False, "dica": "Foto escura, óculos à direita. Ideal 1920x900 px."},
    "why":     {"nome": "Fundo \"Por que escolher\"", "max": 1920, "svg": False, "dica": "Foto escura, assunto à direita. Ideal 1920x700 px."},
    "care":    {"nome": "Foto de \"Cuidados\" (lado esquerdo)", "max": 1200, "svg": False, "dica": "Foto com fundo escuro. Ideal 1000x700 px."},
    "cert":    {"nome": "Fundo do certificado", "max": 1920, "svg": False, "dica": "Foto escura. Ideal 1920x700 px."},
    "contato": {"nome": "Fundo do contato (final)", "max": 1920, "svg": False, "dica": "Foto escura, óculos à direita. Ideal 1920x700 px."},
    "og":      {"nome": "Imagem de compartilhamento", "max": 1200, "formato": "jpg", "dica": "WhatsApp/Facebook/Google. Exatamente 1200x630 px."},
}

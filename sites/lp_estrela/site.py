"""Manifesto do site lp_estrela — Estrela do Céu Móveis Planejados.
LP de uma página. Do painel vêm só o logo e a foto de fundo da hero; as demais imagens ficam no código.
"""
META = {"nome": "Estrela do Céu", "icones": []}
SLOTS = {
    "logo": {"nome": "Logo (cabeçalho e rodapé)", "max": 600, "svg": True, "dica": "PNG/WebP transparente ou SVG, legível sobre fundo azul-escuro. Sem logo, aparece a estrela + texto. Ideal 400x200 px."},
    "hero": {"nome": "Fundo do topo (hero)", "max": 1920, "svg": False, "dica": "Foto do ambiente; o site escurece o lado esquerdo para o texto. Sem foto, fica a animação atual. Ideal 1920x900 px."},
}

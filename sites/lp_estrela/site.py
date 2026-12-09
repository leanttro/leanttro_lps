"""Manifesto do site lp_estrela — Estrela do Céu Móveis Planejados.
LP de uma página. Nenhuma imagem fica no HTML/CSS: tudo vem do painel (aba "Imagens do site").
Sem foto num slot, o site mostra o visual de antes (veja a dica de cada slot).
"""
META = {"nome": "Estrela do Céu", "icones": []}
SLOTS = {
    "logo":            {"nome": "Logo (cabeçalho e rodapé)", "max": 600, "svg": True, "dica": "PNG/WebP transparente ou SVG, legível sobre fundo azul-escuro. Sem logo, aparece a estrela + texto. Ideal 400x200 px."},
    "hero":            {"nome": "Fundo do topo (hero)", "max": 1920, "svg": False, "dica": "Foto do ambiente; o site escurece o lado esquerdo para o texto. Sem foto, fica a animação atual. Ideal 1920x900 px."},
    "amb_cozinha":     {"nome": "Card: Cozinhas Planejadas", "max": 800, "svg": False, "dica": "Foto sem texto escrito (o rótulo é colocado pelo site). Ideal 800x600 px."},
    "amb_quarto":      {"nome": "Card: Quartos e Dormitórios", "max": 800, "svg": False, "dica": "Foto sem texto escrito (o rótulo é colocado pelo site). Ideal 800x600 px."},
    "amb_sala":        {"nome": "Card: Salas e Painéis", "max": 800, "svg": False, "dica": "Foto sem texto escrito (o rótulo é colocado pelo site). Ideal 800x600 px."},
    "amb_escritorio":  {"nome": "Card: Escritórios e Ambientes Comerciais", "max": 800, "svg": False, "dica": "Foto sem texto escrito (o rótulo é colocado pelo site). Ideal 800x600 px."},
    "proj_cozinha":    {"nome": "Projeto 1 (cozinha)", "max": 800, "svg": False, "dica": "Foto do projeto. Ideal 800x640 px."},
    "proj_quarto":     {"nome": "Projeto 2 (quarto)", "max": 800, "svg": False, "dica": "Foto do projeto. Ideal 800x640 px."},
    "proj_sala":       {"nome": "Projeto 3 (sala)", "max": 800, "svg": False, "dica": "Foto do projeto. Ideal 800x640 px."},
    "proj_escritorio": {"nome": "Projeto 4 (escritório)", "max": 800, "svg": False, "dica": "Foto do projeto. Ideal 800x640 px."},
    "cta":             {"nome": "Foto do bloco final (lado direito)", "max": 1600, "svg": False, "dica": "Aparece à direita do \"O próximo ambiente dos seus sonhos\"; o lado esquerdo é esmaecido. Ideal 1600x640 px."},
    "og":              {"nome": "Imagem de compartilhamento", "max": 1200, "formato": "jpg", "dica": "WhatsApp/Facebook/Google. Exatamente 1200x630 px."},
}

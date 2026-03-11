class Heroi {
constructor(nome, idade, tipo) {
    this.nome = nome
    this.idade = idade
    this.tipo = tipo
}

atacar() {
    let ataque = ""

    if (this.tipo === "mago") {
ataque = "magia"
    } else if (this.tipo === "guerreiro") {
ataque = "espada"
    } else if (this.tipo === "monge") {
ataque = "artes marciais"
    } else if (this.tipo === "ninja") {
ataque = "shuriken"
    }

    console.log(`O ${this.tipo} atacou usando ${ataque}`)
}
}

// Heróis
let heroi1 = new Heroi("Arthus", 30, "guerreiro")
let heroi2 = new Heroi("Merlin", 120, "mago")
let heroi3 = new Heroi("Lee", 40, "monge")
let heroi4 = new Heroi("Hanzo", 28, "ninja")

// Executando ataques
heroi1.atacar()
heroi2.atacar()
heroi3.atacar()
heroi4.atacar()

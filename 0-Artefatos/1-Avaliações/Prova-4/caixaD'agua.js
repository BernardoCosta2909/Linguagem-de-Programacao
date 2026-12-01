class CaixaDagua {
    #litros = 0;

    constructor(capacidade) {
        this.capacidade = capacidade;
    }

    get litros() {
        return this.#litros
    }

    set litros(valor) {
        if (valor < 0, valor > this.capacidade) {
            console.log("Valor inválido:", valor + ". A caixa guarda no máximo", this.capacidade, "litros.\n")
        } else {
            this.#litros += valor;
            console.log("Caixa com", this.#litros, "litros.\n")
        }
    }

    get nivel() {
        console.log("Porcentagem de água:", (this.#litros / this.capacidade * 100).toFixed(0) + "%.\n")
    }

    consumir(valor) {
       this.#litros -= valor;
    }
}

const caixa = new CaixaDagua(1000);

caixa.litros = 800;
console.log(caixa.nivel);
caixa.consumir(300);
console.log(caixa.nivel);
caixa.litros = 1500;
caixa.consumir(900);
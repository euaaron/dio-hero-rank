function parseExpToRank(exp) {
    if (exp < 1000) return "Ferro";
    if (exp < 2000) return "Bronze";
    if (exp < 5000) return "Prata";
    if (exp < 7000) return "Ouro";
    if (exp < 8000) return "Platina";
    if (exp < 9000) return "Ascendente";
    if (exp < 10000) return "Imortal";
    return "Radiante";
}

let hero = { name: "", exp: 0 };

process.stdin.setEncoding("utf8");

const askName = () => process.stdout.write("Digite o nome do herói: ");
const askExp = () => process.stdout.write("Digite a experiência do herói: ");

askName();

process.stdin.on("data", (data) => {
    let value = data.trim();
    if (hero.name === "") {
        if (!value) {
            console.error("Nome inválido, tente novamente.");
            askName();
            return;
        }
        hero.name = value;
        askExp();
        return;
    }

    value = parseInt(value, 10);
    if (isNaN(value)) {
        console.error("Experiência inválida, tente novamente.");
        askExp();
        return;
    }
    hero.exp = value;
    console.log(`O Herói de nome **${hero.name}** está no nível de **${parseExpToRank(hero.exp)}**`);
    process.stdin.pause();
    process.exit(0);
});
const GREETING = [
    'Lista de Tarefas',
    'Anotações',
    'Lista de Pendências'
];

module.exports = async (req, res) => {
    res.send({
        greeting: GREETING[Math.floor( Math.random()* GREETING.length)],
    });
};

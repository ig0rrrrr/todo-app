const GREETINGS = [
    "Hallo Julia",
    "Hallo Christian"
];

module.exports = async (req, res) => {
    res.send({
        greeting: GREETINGS[ Math.floor( Math.random() * GREETINGS.length )],
    });
};

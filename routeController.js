const { exec } = require("child_process");
const path = require("path");

exports.findRoute = (req, res) => {

    const pickup = req.body.pickup;
    const destination = req.body.destination;

    // Full path to main.exe
    const exePath = path.join(__dirname, "..", "RouteOptimizationEngine", "main.exe");

    const command = `"${exePath}" "${pickup}" "${destination}"`;

    exec(command, (error, stdout, stderr) => {

        if (error) {
            console.error(error);

            return res.status(500).json({
                success: false,
                message: "Unable to execute C++ program."
            });
        }

        res.json({
            success: true,
            result: stdout
        });

    });

};
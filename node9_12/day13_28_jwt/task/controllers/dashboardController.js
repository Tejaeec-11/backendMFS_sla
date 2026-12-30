//Task 5 – Return dashboard message and logged-in user details.



const getDashboard = (req, res) => {

    return res.status(200).json({
        message: "Welcome to dashboard",
        user: req.user
    });

};

export default getDashboard;

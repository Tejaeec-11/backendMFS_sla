import userModels from "../models/userModels.js"

export const addDatas = async (req, res) => {
    try {
        const { username, usermobile, userage } = req.body

        if (!username || !usermobile || !userage) {
            return res.status(400).json({ msg: "Please Fill the Form" })
        }

        const adding = await userModels.create({
            username,
            usermobile,
            userage
        })

        console.log("Saved Data:", adding)

        res.status(201).json({ msg: "Successfully Done" })

    } catch (error) {
        console.log("error", error)
        res.status(500).json({ msg: "Internal Error" })
    }
}
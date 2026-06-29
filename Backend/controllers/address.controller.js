import Address from "../model/Address.js";

export const addAddress = async (req, res) => {
    try{
        const address = await Address.create(req.body);
        res.json({message: "Address added successfully", address});
    }catch(error){
        res.status(500).json({
            message: "Error saving address",
            error
        })
    }
};

// Get Addresses by userId
export const getAddressesByUserId = async (req, res) => {
    try{
        const addresses = await Address.find({userId: req.params.userId});
        res.json(addresses);
    }catch(error){
        res.status(500).json({
            message: "Error fetching addresses",
            error
        })
    }
}

export const deleteAddress = async (req, res) => {
    try {
        await Address.findByIdAndDelete(req.params.id);

        res.json({
            message: "Address deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error
        });
    }
};
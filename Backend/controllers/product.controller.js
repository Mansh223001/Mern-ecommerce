import Product from "../model/product.js";

// create a new product
export const createProduct = async (req, res) => {
    try{
        const product = await Product.create(req.body);
        res.json({
            message: "Product created successfully",
            product
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
    
};

// get all products
export const getAllProducts = async (req, res) => {
    try{
        const {search, category}= req.query;

        let filter = {};

        if (search){
            filter.title = { $regex: search, $options: "i"};
        }

        if(category){
            filter.category = category;
        }
        const products = await Product.find(filter).sort({ createdAt: -1 });
        res.json(products)
    }catch(error){
        res.status(500).json({ message: "Server error", error });
    }
};

// Get Single Product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error,
    });
  }
};

// Update a product
export const updateProduct = async (req, res) => {
    try{
        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
             {
        returnDocument: "after",
        runValidators: true
      }
        );

        if (!updated) {
      return res.status(404).json({
        message: "Product not found"
      });
    }
        res.json({
            message: "Product updated successfully",
            updated
        });
    }catch(error){
         res.status(500).json({
        message: "Server error",
        error
    });
    }
}

// Delete a product
export const deleteProduct = async (req, res) => {
    try{
        await Product.findByIdAndDelete(req.params.id);
        res.json({message: "Product deleted successfully"});
    }catch(error){
         console.error("Delete Error:", error);
        res.status(500).json({ message: "Server error", error});
    }
}
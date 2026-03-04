import Product from "../models/Product.js"

export const getAllProducts = async (req, res)=>{
    try{
        const products = await Product.find();
        return res.status(200).json(products);
    }catch(err){
        return res.status(500).json({message: "Error fetching products" , error: err.message});
    }
} ;

export const getProductById = async (req, res)=>{
    try{
        const product = await Product.findById(req.params.id);
        if(!product){
            return res.status(404).json({message: "Product not found"});
        }
        return res.status(200).json(product);
    }catch(err){
        return res.status(500).json({message: "Error fetching product", error: err.message});
    }
};

export const createProduct = async (req, res)=>{
    const {name, price, description, image, countInStock} = req.body;
    try{
        const product = await Product.create({
            name,
            price,
            description,
            image,
            countInStock
        })
        return res.status(201).json(product);
    }catch(err){
        return res.status(500).json({message: "Error creating product", error: err.message});
    }
};

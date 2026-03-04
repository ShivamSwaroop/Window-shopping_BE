import Order from "../models/Order.js";

//create new order
export const createOrder = async (req, res)=>{
    try{
    const {orderItems, shippingAddress, totalPrice} = req.body;

    if(!orderItems || orderItems.length === 0){
        return res.status(400).json({message: "No order items"});
    }

    const order = new Order({
        user: req.user._id,
        orderItems,
        shippingAddress,
        totalPrice
    });

    const createdOrder = await order.save();

    res.status(201).json(createdOrder);
}catch(err){
    return res.status(500).json({message: "Error creating order", error: err.message});
}
}

export const getOrderById = async (req, res)=>{
    try{
        const orders = await Order.find({user: req.user._id});
        res.status(200).json(orders);
    }catch(err){
        return res.status(500).json({message: "Error fetching orders", error: err.message});
    };
};
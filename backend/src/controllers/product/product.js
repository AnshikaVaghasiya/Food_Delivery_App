import { MenuItems } from "../../models/menuItems.js";

export const getProductsByCategory = async (req, reply) => {
    const { categoryId } = req.params;

    try {
        const products = await MenuItems.find({ category: categoryId })
        .select("-category")
        .exec();

        return reply.send(products);
    } catch (error) {
        return reply.code(500).send({ message : "An error occurred while fetching products.",error});
    }
};
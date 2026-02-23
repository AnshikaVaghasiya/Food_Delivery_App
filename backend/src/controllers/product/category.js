import {Category}  from "../../models/category.js";

export const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        return reply.send(categories);
    } catch (error) {
        return reply.code(500).send({ message : "An error occurred while fetching categories.",error});
    }
};
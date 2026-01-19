import type { Request, Response } from "express";

const products = [
  { id: 1, name: "Product A", price: 100 },
  { id: 2, name: "Product B", price: 150 },
  { id: 3, name: "Product C", price: 200 },
];

export const getAllProducts = (req: Request, res: Response) => {
  res.status(200).json({ products });
};
export const createProduct = (req: Request, res: Response) => {
  const { id, name, price } = req.body;
  products.push({ id, name, price });
  res.status(201).json({ products });
};
export const getProductById = (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const product = products.find((p) => p.id === id);

  return res.status(200).json({ product });
};

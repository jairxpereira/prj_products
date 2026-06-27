import { Request, Response } from "express";
import * as service from "../services/products-service";
import { InformationModel } from "../models/info-model";

export const getProduct = async (req: Request, res: Response) => {
  const httpResponse = await service.getProductService();
  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getProductById = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const httpResponse = await service.getProductByIdService(id);
  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const postProduct = async (req: Request, res: Response) => {
  const bodyValue = req.body;
  const httpResponse = await service.createProductService(bodyValue);

  if (httpResponse) {
    res.status(httpResponse.statusCode).json(httpResponse.body);
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const httpResponse = await service.deleteProductService(id);

  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const updateProduct = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const bodyValue: InformationModel = req.body;
  const httpResponse = await service.updateProductService(id, bodyValue);
  res.status(httpResponse.statusCode).json(httpResponse.body); 
};

import { ProductModel } from "../models/product-model";
import { InformationModel } from "../models/info-model";
import * as ProductRepository from "../repositories/products-repository";
import * as HttpResponse from "../utils/http-helper";

export const getProductService = async () => {
  const data = await ProductRepository.findAllProducts();
  let response = null;

  if (data) {
    response = await HttpResponse.ok(data);
  } else {
    response = await HttpResponse.noContent();
  }

  return response;
};

export const getProductByIdService = async (id: number) => {
  //pedir pro repisotório de dados
  const data = await ProductRepository.findProductById(id);
  let response = null;

  if (data) {
    response = await HttpResponse.ok(data);
  } else {
    response = await HttpResponse.noContent();
  }

  return response;
};

export const createProductService = async (player: ProductModel) => {
  let response = null;

  //verifica se está vazio
  if (Object.keys(player).length !== 0) {
    await ProductRepository.insertProduct(player);
    response = await HttpResponse.created();
  } else {
    response = await HttpResponse.badRequest();
  }

  return response;
};

export const deleteProductService = async (id: number) => {
  let response = null;
  const isDeleted = await ProductRepository.deleteOneProduct(id);

  if (isDeleted) {
    response = await HttpResponse.ok({ message: "deleted" });
  } else {
    response = await HttpResponse.badRequest();
  }

  return response;
};

export const updateProductService = async (
  id: number,
  information: InformationModel
 ) => {
  const data = await ProductRepository.findAndModifyProduct(id, information);
  let response = null;

  if (Object.keys(data).length === 0) {
    response = await HttpResponse.badRequest();
  } else {
    response = await HttpResponse.ok(data);
  }

  return response;
 };

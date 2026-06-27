import { ProductModel } from "../models/product-model";
import { InformationModel } from "../models/info-model";

// Products
// Banco de dados em memória para simular persistência
let database:ProductModel[] = [
  {
    id: 1,
    name: "Teclado Mecânico RGB",
    description: "Teclado mecânico switch blue com retroiluminação RGB e layout ABNT2.",
    price: 249.90,
    stock: 15,
    category: "Periféricos"
  },
  {
    id: 2,
    name: "Mouse Gamer Sem Fio",
    description: "Mouse gamer sem fio de alta precisão com até 16000 DPI e bateria recarregável.",
    price: 189.90,
    stock: 22,
    category: "Periféricos"
  },
  {
    id: 3,
    name: "Monitor Ultrawide 29\"",
    description: "Monitor Ultrawide IPS de 29 polegadas com taxa de atualização de 75Hz e HDR10.",
    price: 1299.00,
    stock: 8,
    category: "Monitores"
  },
  {
    id: 4,
    name: "Headset Gamer 7.1",
    description: "Headset com som surround 7.1 virtual, microfone com cancelamento de ruído e conexão USB.",
    price: 319.50,
    stock: 12,
    category: "Áudio"
  },
  {
    id: 5,
    name: "Cadeira Gamer Ergonômica",
    description: "Cadeira gamer reclinável com almofadas de lombar e pescoço e braços reguláveis.",
    price: 899.90,
    stock: 5,
    category: "Móveis"
  }
];
// produtos[].end




export const findAllProducts = async (): Promise<ProductModel[]> => {
  return database;
};

export const findProductById = async (
  id: number
): Promise<ProductModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const insertProduct = async (player: ProductModel) => {
  database.push(player);
};

export const deleteOneProduct = async (id: number) => {
  const index = database.findIndex((p) => p.id === id);

  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }

  return false;
};

export const findAndModifyProduct = async (
  id: number,
  information: InformationModel
 ): Promise<ProductModel> => {
  //find product
  const productIndex = database.findIndex((product) => product.id === id);

  if (productIndex !== -1) {
    database[productIndex] = information;
  }

  return database[productIndex];
 };

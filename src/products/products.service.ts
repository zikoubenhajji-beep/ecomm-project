
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './entities/product.entity.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';


@Injectable()

export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel:
      Model<ProductDocument>,
    ) {}
    create(data: CreateProductDto) {
       return this.productModel.create(data);
    }

  findAll() {
    return this.productModel.find();
  }

  findOne(id: string) {
    return this.productModel.findById(id);
  }

  update(id: string, body: UpdateProductDto) {
    return this.productModel.findByIdAndUpdate(id, body, { new: true });
  }

  remove(id: string) {
    return this.productModel.findByIdAndDelete(id);
  }
}

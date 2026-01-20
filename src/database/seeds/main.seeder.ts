import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { DataSource } from 'typeorm';
import { Customer } from '../../entities/customer.entity';
import { Product } from '../../entities/product.entity';
import { Order } from '../../entities/order.entity';

export default class MainSeeder implements Seeder {
    public async run(
        dataSource: DataSource,
        factoryManager: SeederFactoryManager
    ): Promise<any> {
        const customerFactory = factoryManager.get(Customer);
        const productFactory = factoryManager.get(Product);
        const orderFactory = factoryManager.get(Order);

        console.log('Seeding Customers...');
        await customerFactory.saveMany(20000); // 20k Customers

        console.log('Seeding Products...');
        await productFactory.saveMany(10000); // 10k Products

        const customers = await dataSource.getRepository(Customer).find({ select: ['id'] });
        const products = await dataSource.getRepository(Product).find({ select: ['id'] });

        console.log('Seeding Orders...');
        const totalOrders = 70000;
        const chunkSize = 5000;

        for (let i = 0; i < totalOrders; i += chunkSize) {
            const orders: Order[] = [];
            for (let j = 0; j < chunkSize; j++) {
                const order = await orderFactory.make();
                order.customer = customers[Math.floor(Math.random() * customers.length)];

                const randomProductCount = Math.floor(Math.random() * 5) + 1;
                const selectedProducts: Product[] = [];
                const selectedProductIds = new Set<number>();

                while (selectedProductIds.size < randomProductCount) {
                    const randomProduct = products[Math.floor(Math.random() * products.length)];
                    if (!selectedProductIds.has(randomProduct.id)) {
                        selectedProductIds.add(randomProduct.id);
                        selectedProducts.push(randomProduct);
                    }
                }
                order.products = selectedProducts;
                orders.push(order);
            }

            await dataSource.getRepository(Order).save(orders);
            console.log(`Inserted ${i + chunkSize} orders...`);
        }
    }
}

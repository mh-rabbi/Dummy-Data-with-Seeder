import { setSeederFactory } from 'typeorm-extension';
import { ShopProductSKUVariant } from '../../entities/shop-product-sku-variant.entity';

export default setSeederFactory(ShopProductSKUVariant, (faker) => {
    const skuVar = new ShopProductSKUVariant();
    skuVar.shopProductSkuId = faker.number.int({ min: 1, max: 10000 });
    skuVar.attributeId = faker.number.int({ min: 1, max: 100 });
    skuVar.attributeValueId = faker.number.int({ min: 1, max: 100 });
    skuVar.isActive = true;
    skuVar.creatorName = 'System Seeder';
    return skuVar;
});

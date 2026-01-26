import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { DataSource } from 'typeorm';
import { Product } from '../../entities/product.entity';
import { Category } from '../../entities/category.entity';
import { GenericName } from '../../entities/generic-name.entity';
import { GenericNameSafetyAdvice } from '../../entities/generic-name-safety-advice.entity';
import { GenericNameFAQ } from '../../entities/generic-name-faq.entity';
import { Brand } from '../../entities/brand.entity';
import { Collection } from '../../entities/collection.entity';
import { Attribute } from '../../entities/attribute.entity';
import { AttributeValue } from '../../entities/attribute-value.entity';
import { ProductAttribute } from '../../entities/product-attribute.entity';
import { ProductCategory } from '../../entities/product-category.entity';
import { ProductCollection } from '../../entities/product-collection.entity';
import { ProductMedia } from '../../entities/product-media.entity';
import { ShopProductSKUVariant } from '../../entities/shop-product-sku-variant.entity';
import { ShopProductSKU } from '../../entities/shop-product-sku.entity';
import { ShopProduct } from '../../entities/shop-product.entity';
import { Shop } from '../../entities/shop.entity';

export default class MainSeeder implements Seeder {
    public async run(
        dataSource: DataSource,
        factoryManager: SeederFactoryManager
    ): Promise<any> {
        // --- 1. SET YOUR VOLUME HERE ---
        const COUNT = 10000;

        console.log(`Starting Instant Bulk Seeding: ${COUNT} records per entity`);

        // --- STEP 1: Create Base/Independent Entities First ---
        console.log('Step 1: Generating base entities (Categories, Brands, Collections, GenericNames, Attributes, Shops)...');
        const categories = await factoryManager.get(Category).saveMany(100);
        const brands = await factoryManager.get(Brand).saveMany(500);
        const collections = await factoryManager.get(Collection).saveMany(50);
        const genericNames = await factoryManager.get(GenericName).saveMany(COUNT);
        const attributes = await factoryManager.get(Attribute).saveMany(100);
        const shops = await factoryManager.get(Shop).saveMany(1000);

        console.log(`✓ Created ${categories.length} categories, ${brands.length} brands, ${collections.length} collections, ${genericNames.length} generic names, ${attributes.length} attributes, ${shops.length} shops`);

        // --- STEP 2: Create Products (depends on Category, Brand, Collection) ---
        console.log('Step 2: Generating Products...');
        const products: Product[] = [];
        const productFactory = factoryManager.get(Product);
        for (let i = 0; i < COUNT; i++) {
            const product = await productFactory.make();
            product.category = categories[Math.floor(Math.random() * categories.length)];
            product.brand = brands[Math.floor(Math.random() * brands.length)];
            product.collection = collections[Math.floor(Math.random() * collections.length)];
            products.push(product);

            if (products.length >= 2000) {
                await dataSource.getRepository(Product).save(products.splice(0, 2000));
            }
        }
        await dataSource.getRepository(Product).save(products);
        console.log(`✓ Created ${COUNT} products`);

        // --- STEP 3: Create AttributeValues (depends on Attribute) ---
        console.log('Step 3: Generating AttributeValues...');
        const attributeValues: AttributeValue[] = [];
        const attributeValueFactory = factoryManager.get(AttributeValue);
        for (let i = 0; i < COUNT; i++) {
            const attrValue = await attributeValueFactory.make();
            attrValue.attributeId = attributes[Math.floor(Math.random() * attributes.length)].id;
            attributeValues.push(attrValue);

            if (attributeValues.length >= 2000) {
                await dataSource.getRepository(AttributeValue).save(attributeValues.splice(0, 2000));
            }
        }
        await dataSource.getRepository(AttributeValue).save(attributeValues);
        console.log(`✓ Created ${COUNT} attribute values`);

        // Get all saved products and attribute values for junction tables
        const allProducts = await dataSource.getRepository(Product).find({ take: COUNT });
        const allAttributeValues = await dataSource.getRepository(AttributeValue).find({ take: COUNT });

        // --- STEP 4: Create Junction Tables (ProductAttribute, ProductCategory, ProductCollection) ---
        console.log('Step 4: Generating junction tables (ProductAttribute, ProductCategory, ProductCollection)...');

        // ProductAttribute
        const productAttributes: ProductAttribute[] = [];
        const productAttributeFactory = factoryManager.get(ProductAttribute);
        let productAttributeCount = 0;
        for (let i = 0; i < Math.min(COUNT, allProducts.length); i++) {
            const pa = await productAttributeFactory.make();
            pa.productId = allProducts[i].id;
            pa.attributeId = attributes[Math.floor(Math.random() * attributes.length)].id;
            productAttributes.push(pa);

            if (productAttributes.length >= 2000) {
                await dataSource.getRepository(ProductAttribute).save(productAttributes.splice(0, 2000));
                productAttributeCount += 2000;
            }
        }
        if (productAttributes.length > 0) {
            await dataSource.getRepository(ProductAttribute).save(productAttributes);
            productAttributeCount += productAttributes.length;
        }
        console.log(`✓ Created ${productAttributeCount} product attributes`);

        // ProductCategory
        const productCategories: ProductCategory[] = [];
        const productCategoryFactory = factoryManager.get(ProductCategory);
        let productCategoryCount = 0;
        for (let i = 0; i < Math.min(COUNT, allProducts.length); i++) {
            const pc = await productCategoryFactory.make();
            pc.productId = allProducts[i].id;
            pc.categoryId = categories[Math.floor(Math.random() * categories.length)].id;
            productCategories.push(pc);

            if (productCategories.length >= 2000) {
                await dataSource.getRepository(ProductCategory).save(productCategories.splice(0, 2000));
                productCategoryCount += 2000;
            }
        }
        if (productCategories.length > 0) {
            await dataSource.getRepository(ProductCategory).save(productCategories);
            productCategoryCount += productCategories.length;
        }
        console.log(`✓ Created ${productCategoryCount} product categories`);

        // ProductCollection
        const productCollections: ProductCollection[] = [];
        const productCollectionFactory = factoryManager.get(ProductCollection);
        let productCollectionCount = 0;
        for (let i = 0; i < Math.min(COUNT, allProducts.length); i++) {
            const pc = await productCollectionFactory.make();
            pc.productId = allProducts[i].id;
            pc.collectionId = collections[Math.floor(Math.random() * collections.length)].id;
            productCollections.push(pc);

            if (productCollections.length >= 2000) {
                await dataSource.getRepository(ProductCollection).save(productCollections.splice(0, 2000));
                productCollectionCount += 2000;
            }
        }
        if (productCollections.length > 0) {
            await dataSource.getRepository(ProductCollection).save(productCollections);
            productCollectionCount += productCollections.length;
        }
        console.log(`✓ Created ${productCollectionCount} product collections`);

        // --- STEP 5: Create ProductMedia (depends on Product) ---
        console.log('Step 5: Generating ProductMedia...');
        const productMedias: ProductMedia[] = [];
        const productMediaFactory = factoryManager.get(ProductMedia);
        let productMediaCount = 0;
        for (let i = 0; i < Math.min(COUNT, allProducts.length); i++) {
            const pm = await productMediaFactory.make();
            pm.productId = allProducts[i].id;
            productMedias.push(pm);

            if (productMedias.length >= 2000) {
                await dataSource.getRepository(ProductMedia).save(productMedias.splice(0, 2000));
                productMediaCount += 2000;
            }
        }
        if (productMedias.length > 0) {
            await dataSource.getRepository(ProductMedia).save(productMedias);
            productMediaCount += productMedias.length;
        }
        console.log(`✓ Created ${productMediaCount} product media`);

        // --- STEP 6: Create ShopProducts (depends on Shop and Product) ---
        console.log('Step 6: Generating ShopProducts...');
        const shopProducts: ShopProduct[] = [];
        const shopProductFactory = factoryManager.get(ShopProduct);
        let shopProductCount = 0;
        for (let i = 0; i < Math.min(COUNT, allProducts.length); i++) {
            const sp = await shopProductFactory.make();
            sp.shopId = shops[Math.floor(Math.random() * shops.length)].id;
            sp.productId = allProducts[i].id;
            shopProducts.push(sp);

            if (shopProducts.length >= 2000) {
                await dataSource.getRepository(ShopProduct).save(shopProducts.splice(0, 2000));
                shopProductCount += 2000;
            }
        }
        if (shopProducts.length > 0) {
            await dataSource.getRepository(ShopProduct).save(shopProducts);
            shopProductCount += shopProducts.length;
        }
        console.log(`✓ Created ${shopProductCount} shop products`);

        // Get all saved shop products for SKUs
        const allShopProducts = await dataSource.getRepository(ShopProduct).find({ take: COUNT });

        // --- STEP 7: Create ShopProductSKUs (depends on ShopProduct) ---
        console.log('Step 7: Generating ShopProductSKUs...');
        const shopProductSKUs: ShopProductSKU[] = [];
        const shopProductSKUFactory = factoryManager.get(ShopProductSKU);
        let shopProductSKUCount = 0;
        for (let i = 0; i < Math.min(COUNT, allShopProducts.length); i++) {
            const sku = await shopProductSKUFactory.make();
            sku.shopProductId = allShopProducts[i].id;
            shopProductSKUs.push(sku);

            if (shopProductSKUs.length >= 2000) {
                await dataSource.getRepository(ShopProductSKU).save(shopProductSKUs.splice(0, 2000));
                shopProductSKUCount += 2000;
            }
        }
        if (shopProductSKUs.length > 0) {
            await dataSource.getRepository(ShopProductSKU).save(shopProductSKUs);
            shopProductSKUCount += shopProductSKUs.length;
        }
        console.log(`✓ Created ${shopProductSKUCount} shop product SKUs`);

        // Get all saved SKUs for variants
        const allSKUs = await dataSource.getRepository(ShopProductSKU).find({ take: COUNT });

        // --- STEP 8: Create ShopProductSKUVariants (depends on ShopProductSKU, Attribute, AttributeValue) ---
        console.log('Step 8: Generating ShopProductSKUVariants...');
        const skuVariants: ShopProductSKUVariant[] = [];
        const skuVariantFactory = factoryManager.get(ShopProductSKUVariant);
        let skuVariantCount = 0;
        for (let i = 0; i < Math.min(COUNT, allSKUs.length); i++) {
            const skuVar = await skuVariantFactory.make();
            skuVar.shopProductSkuId = allSKUs[i].id;
            skuVar.attributeId = attributes[Math.floor(Math.random() * attributes.length)].id;
            skuVar.attributeValueId = allAttributeValues[Math.floor(Math.random() * allAttributeValues.length)].id;
            skuVariants.push(skuVar);

            if (skuVariants.length >= 2000) {
                await dataSource.getRepository(ShopProductSKUVariant).save(skuVariants.splice(0, 2000));
                skuVariantCount += 2000;
            }
        }
        if (skuVariants.length > 0) {
            await dataSource.getRepository(ShopProductSKUVariant).save(skuVariants);
            skuVariantCount += skuVariants.length;
        }
        console.log(`✓ Created ${skuVariantCount} SKU variants`);

        // --- STEP 9: Create GenericName related entities ---
        console.log('Step 9: Generating GenericName Safety Advice & FAQs...');
        const adviceFactory = factoryManager.get(GenericNameSafetyAdvice);
        const faqFactory = factoryManager.get(GenericNameFAQ);

        const advices: GenericNameSafetyAdvice[] = [];
        const faqs: GenericNameFAQ[] = [];
        let adviceCount = 0;
        let faqCount = 0;

        for (const gn of genericNames) {
            const advice = await adviceFactory.make();
            advice.genericNameId = gn.id;
            advices.push(advice);

            for (let j = 0; j < 1; j++) {
                const faq = await faqFactory.make();
                faq.genericNameId = gn.id;
                faqs.push(faq);
            }

            if (advices.length >= 2000) {
                await dataSource.getRepository(GenericNameSafetyAdvice).save(advices.splice(0, 2000));
                await dataSource.getRepository(GenericNameFAQ).save(faqs.splice(0, 2000));
                adviceCount += 2000;
                faqCount += 2000;
            }
        }
        if (advices.length > 0) {
            await dataSource.getRepository(GenericNameSafetyAdvice).save(advices);
            adviceCount += advices.length;
        }
        if (faqs.length > 0) {
            await dataSource.getRepository(GenericNameFAQ).save(faqs);
            faqCount += faqs.length;
        }
        console.log(`✓ Created ${adviceCount} safety advices and ${faqCount} FAQs`);

        console.log('✅ Seeding completed successfully!');
    }
}

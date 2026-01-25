import { setSeederFactory } from 'typeorm-extension';
import { Category } from '../../entities/category.entity';

export default setSeederFactory(Category, (faker) => {
    const cat = new Category();
    cat.name = faker.helpers.arrayElement(['Tablets', 'Syrups', 'Injections', 'Ointments', 'Medical Devices', 'Healthcare Books']);
    cat.slug = faker.helpers.slugify(cat.name).toLowerCase() + '-' + faker.string.uuid();
    cat.tag = faker.commerce.productAdjective();
    cat.commission = parseFloat(faker.commerce.price({ min: 1, max: 10 }));
    cat.imageUrl = `https://loremflickr.com/640/480/pharmacy,pill?lock=${faker.number.int({ min: 1, max: 10000 })}`;
    cat.sequenceNo = faker.number.int({ min: 1, max: 100 });
    cat.isPopular = faker.datatype.boolean();
    cat.isForMedicine = true;
    cat.isActive = true;
    cat.creatorName = 'System Seeder';
    return cat;
});

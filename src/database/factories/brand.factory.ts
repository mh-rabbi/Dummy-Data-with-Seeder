import { setSeederFactory } from 'typeorm-extension';
import { Brand } from '../../entities/brand.entity';

export default setSeederFactory(Brand, (faker) => {
    const brand = new Brand();
    brand.name = faker.company.name() + ' ' + faker.commerce.productName();
    brand.dosageForm = faker.helpers.arrayElement(['Tablet', 'Capsule', 'Syrup', 'Injection']);
    brand.strength = faker.helpers.arrayElement(['500mg', '250mg', '100mg']);
    brand.price = parseFloat(faker.commerce.price());
    brand.availability = faker.helpers.arrayElement(['In Stock', 'Out of Stock']);
    brand.prescriptionRequired = faker.datatype.boolean();
    return brand;
});

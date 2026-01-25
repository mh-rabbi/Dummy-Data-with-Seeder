import { setSeederFactory } from 'typeorm-extension';
import { GenericName } from '../../entities/generic-name.entity';

export default setSeederFactory(GenericName, (faker) => {
    const gn = new GenericName();
    gn.name = faker.commerce.productName() + ' Generic';
    gn.introduction = faker.lorem.paragraph();
    gn.benefits = faker.lorem.paragraphs(2);
    gn.isPrescribed = faker.datatype.boolean();
    gn.isFrozen = faker.datatype.boolean();
    gn.isAntibiotic = faker.datatype.boolean();
    gn.isActive = true;
    gn.creatorName = 'System Seeder';
    return gn;
});

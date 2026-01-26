
import { setSeederFactory } from 'typeorm-extension';
import { GenericName } from '../../entities/generic-name.entity';

export default setSeederFactory(GenericName, (faker) => {
    const gn = new GenericName();
    gn.name = faker.commerce.productName();
    gn.introduction = faker.lorem.paragraph();
    gn.benefits = faker.lorem.paragraphs(2);
    gn.isPrescribed = faker.datatype.boolean();
    gn.isFrozen = faker.datatype.boolean();
    gn.isAntibiotic = faker.datatype.boolean();
    gn.isActive = faker.datatype.boolean();
    gn.createdBy = faker.number.int({ min: 1, max: 100 });
    gn.updatedBy = faker.number.int({ min: 1, max: 100 });
    gn.deletedBy = faker.number.int({ min: 1, max: 100 });
    gn.creatorName = faker.person.fullName();
    gn.updaterName = faker.person.fullName();
    return gn;
});

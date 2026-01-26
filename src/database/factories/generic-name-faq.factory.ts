
import { setSeederFactory } from 'typeorm-extension';
import { GenericNameFAQ } from '../../entities/generic-name-faq.entity';

export default setSeederFactory(GenericNameFAQ, (faker) => {
    const faq = new GenericNameFAQ();
    faq.genericNameId = faker.number.int({ min: 1, max: 10000 });
    faq.question = faker.lorem.sentence() + '?';
    faq.answer = faker.lorem.paragraph();
    faq.isActive = faker.datatype.boolean();
    faq.createdBy = faker.number.int({ min: 1, max: 100 });
    faq.updatedBy = faker.number.int({ min: 1, max: 100 });
    faq.deletedBy = faker.number.int({ min: 1, max: 100 });
    faq.creatorName = faker.person.fullName();
    faq.updaterName = faker.person.fullName();
    return faq;
});

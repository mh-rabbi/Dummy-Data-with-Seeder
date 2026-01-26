
import { setSeederFactory } from 'typeorm-extension';
import { GenericNameSafetyAdvice } from '../../entities/generic-name-safety-advice.entity';

export default setSeederFactory(GenericNameSafetyAdvice, (faker) => {
    const advice = new GenericNameSafetyAdvice();
    advice.genericNameId = faker.number.int({ min: 1, max: 10000 });
    advice.safetyAdviceId = faker.number.int({ min: 1, max: 1000 });
    advice.description = faker.lorem.paragraphs(2);
    advice.imagePath = `images/safety-advice/${faker.string.alphanumeric(10)}.jpg`;
    advice.imageUrl = faker.image.url();
    advice.isActive = faker.datatype.boolean();
    advice.createdBy = faker.number.int({ min: 1, max: 100 });
    advice.updatedBy = faker.number.int({ min: 1, max: 100 });
    advice.deletedBy = faker.number.int({ min: 1, max: 100 });
    advice.creatorName = faker.person.fullName();
    advice.updaterName = faker.person.fullName();
    return advice;
});

import { registerDecorator, ValidationOptions } from 'class-validator';

export function IsCep(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isCep',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: string) {
          const cep = value.replace(/\D/g, '');
          return /^\d{8}$/.test(cep);
        },
        defaultMessage() {
          return 'CEP inválido';
        },
      },
    });
  };
}

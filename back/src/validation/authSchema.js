const { object, string } = require("yup");

// login Parameters Validation
const loginSchema = object().shape({
    body: object().shape({
        email: string()
            .required('Email or username is required')
            .test('emailOrUsername', 'Invalid email or username', function (value) {
                const { createError } = this;
                if (string().email().isValidSync(value)) {
                    return true; // Email is valid
                }
                if (/^[a-zA-Z0-9_]+$/.test(value)) {
                    return true; // Username is valid
                }
                return createError({ message: 'Invalid email or username' });
            }),
        password: string().required('password is Required'),
    }),
});

const signUpSchema = object().shape({
    body: object().shape({
        email: string()
            .required('Email or username is required')
            .test('emailOrUsername', 'Invalid email or username', function (value) {
                const { createError } = this;
                if (string().email().isValidSync(value)) {
                    return true; // Email is valid
                }
                if (/^[a-zA-Z0-9_]+$/.test(value)) {
                    return true; // Username is valid
                }
                return createError({ message: 'Invalid email or username' });
            }),
        password: string().required('password is Required'),
    }),
})

module.exports = {
    loginSchema,
    signUpSchema
};
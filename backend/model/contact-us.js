// model/user.js
const contactUsModel = (sequelize, Sequelize) => {
    const ContactUs = sequelize.define("contact_us", {
        id: {
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4,
            primaryKey: true
        },
        firstName: {
            type: Sequelize.STRING,
        },
        secondName: {
            type: Sequelize.STRING,
        },
        email: {
            type: Sequelize.STRING,
            allowNull: false,
            trim: true
        },
        phone: {
            type: Sequelize.STRING,
        },
        subject: {
            type: Sequelize.STRING,
        },
        message: {
            type: Sequelize.STRING,
        },
    })
  
    return ContactUs
}

export default contactUsModel
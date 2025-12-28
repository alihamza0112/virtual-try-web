// model/index.js
import Sequelize from 'sequelize'
import contactUsModel from './contact-us'


const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USERNAME, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    operatorAliases: false,
})

const db = {}

// db.Sequelize = Sequelize
// db.sequelize = sequelize
// db.contact_us = contactUsModel(sequelize, Sequelize)
//...

export default db
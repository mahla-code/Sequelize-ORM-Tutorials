'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('articles',[
      {title:"hegf",content:"desdhed",userId:1,createdAt:new Date(),updatedAt:new Date()},
      {title:"hn",content:"hhnnn",userId:2,createdAt:new Date(),updatedAt:new Date()},
      
    ])
     
  },

  async down (queryInterface, Sequelize) {
  
    await queryInterface.bulkDelete('articles', null, {});
    
  }
};

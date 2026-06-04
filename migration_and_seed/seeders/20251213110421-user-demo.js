'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   
    await queryInterface.bulkInsert('users',[
      {fullname:'mine',email:"djshk",age:34,createdAt:new Date(),updatedAt:new Date()},
      {fullname:'lara',email:"mhghgujh",age:21,createdAt:new Date(),updatedAt:new Date()},
      
    ]) 
    
  },

  async down (queryInterface, Sequelize) {
   
    await queryInterface.bulkDelete('users', null, {});
    
  }
};

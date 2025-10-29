import { LightningElement, track } from 'lwc';

export default class HelloSalesforce extends LightningElement {
  @track message = 'Olá! Seja bem-vindo ao Salesforce.';

  changeMessage() {
    this.message = 'Mensagem atualizada! 🚀';
  }
}
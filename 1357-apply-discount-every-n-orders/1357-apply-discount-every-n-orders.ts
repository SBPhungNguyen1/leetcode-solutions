class Cashier {
    private _pricing = new Map<number, number>();
    private _customer = 0;
    private _discount = 0;
    private n = 0;

    constructor(n: number, discount: number, products: number[], prices: number[]) {
        this._pricing = new Map(products.map((id, idx) => ([id, prices[idx]])));
        this._discount = ((100 - discount) / 100);
        this.n = n;
    }

    getBill(product: number[], amount: number[]): number {
        const discount = ++this._customer % this.n === 0 ? this._discount : 1;
        return discount * product.reduce((t, p, idx) => {
            return t + (this._pricing.get(p) * amount[idx]);
        }, 0);
    }
}

/**
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */
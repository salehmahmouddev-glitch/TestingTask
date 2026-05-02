export interface Observer<T> {
  update(data: T): void;
}

export interface Subject<T> {
  subscribe(observer: Observer<T>): void;
  unsubscribe(observer: Observer<T>): void;
  notify(data: T): void;
}

export class EventEmitter<T> implements Subject<T> {
  private observers: Set<Observer<T>> = new Set();

  subscribe(observer: Observer<T>): void {
    this.observers.add(observer);
  }

  unsubscribe(observer: Observer<T>): void {
    this.observers.delete(observer);
  }

  notify(data: T): void {
    this.observers.forEach(observer => observer.update(data));
  }

  get subscriberCount(): number {
    return this.observers.size;
  }
}

export interface StockUpdate {
  symbol: string;
  price: number;
}

export class StockMarket extends EventEmitter<StockUpdate> {
  private prices: Map<string, number> = new Map();

  setPrice(symbol: string, price: number): void {
    this.prices.set(symbol, price);
    this.notify({ symbol, price });
  }

  getPrice(symbol: string): number | undefined {
    return this.prices.get(symbol);
  }
}

export class StockLogger implements Observer<StockUpdate> {
  public log: StockUpdate[] = [];

  update(data: StockUpdate): void {
    this.log.push(data);
  }
}

import { StorageManager } from "@database/index"

export abstract class Data<T> {
  protected _tableName: string
  protected _listTableName: string

  constructor(modelTableName: string) {
    this._tableName = modelTableName
    this._listTableName = modelTableName + 's'
  }

  write(data: T): void {
    StorageManager.writeToLocalStorage(this._tableName, data as object)
  }

  writeAll(datas: T[], isUpdating: boolean = false): void {
    this.writeAllData(this._listTableName, datas, isUpdating)
  }

  writeAllData(listTableName: string, datas: T[], isUpdating: boolean = false): void {
    if (isUpdating || !StorageManager.itExistTable(listTableName))
      StorageManager.writeToLocalStorage(listTableName, datas as object)
  }

  read(): T | undefined {
    return this.readModel(this._tableName)
  }

  readModel(tableName: string): T | undefined {
    const data = StorageManager.readToLocalStorage(tableName)
    return data !== undefined ? data as T : undefined
  }

  readAll(): T[] | undefined {
    return this.readAllData(this._listTableName)
  }

  readAllData(listTableName: string): T[] | undefined {
    const datas = StorageManager.readToLocalStorage(listTableName)
    return datas !== undefined ? datas as T[] : undefined
  }

  removeData(): void {
    StorageManager.removeTable(this._tableName)
  }

  removeDatas(): void {
    StorageManager.removeTable(this._listTableName)
  }

  removeDataName(tableName: string): void {
    StorageManager.removeTable(tableName)
  }
}

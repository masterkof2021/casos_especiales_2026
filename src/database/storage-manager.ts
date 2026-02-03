import { type SemestreProps } from "@src/types"

const DATABASE_VERSION: string = 'v0'

export const writeToLocalStorage = (tableName: string, dataObject: object): void => {
  localStorage.setItem(getTableName(tableName), JSON.stringify(dataObject))
}

export const readToLocalStorage = (tableName: string): object | undefined => {
  const data = localStorage.getItem(getTableName(tableName))
  return data !== null ? JSON.parse(data) : undefined
}

export const itExistTable = (tableName: string): boolean => {
  return localStorage.getItem(getTableName(tableName)) !== null
}

export const sortBySemestreDesc = (semestres: SemestreProps[]): SemestreProps[] => {
  return semestres.sort((a: SemestreProps, b: SemestreProps) => {
    if (a.nivel > b.nivel) { return -1 }
    if (a.nivel < b.nivel) { return 1 }
    return 0
  })
}

export const removeTable = (tableName: string): void => {
  localStorage.removeItem(getTableName(tableName))
}

const getTableName = (tableName: string): string => {
  return `${tableName}-${DATABASE_VERSION}`
}

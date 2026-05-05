import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Inventario {
  @PrimaryGeneratedColumn()
  Autonumerico: number;

  @Column({ nullable: true })
  Codigo_Producto: string;

  @Column({ nullable: true })
  Descripción: string;

  @Column({ nullable: true })
  Descripcion: string;

  @Column({ type: 'float', nullable: true })
  Maximo_Permitido: number;

  @Column({ type: 'float', nullable: true })
  Minimo_Permitido: number;

  @Column({ type: 'float', nullable: true })
  Punto_de_Reorden: number;

  @Column({ nullable: true })
  Unidad_de_Medida: string;

  @Column({ type: 'float', nullable: true })
  Precio1: number;

  @Column({ type: 'float', nullable: true })
  Precio2: number;

  @Column({ type: 'float', nullable: true })
  Precio3: number;

  @Column({ type: 'float', nullable: true })
  Precio4: number;

  @Column({ type: 'float', nullable: true })
  Iva: number;

  @Column({ type: 'boolean', nullable: true })
  Activo: boolean;

  @Column({ nullable: true })
  Grupo_Uno: string;

  @Column({ nullable: true })
  Grupo_Dos: string;

  @Column({ nullable: true })
  Observaciones: string;

  @Column({ type: 'boolean', nullable: true })
  Producto_en_Proceso: boolean;

  @Column({ nullable: true })
  Pertenece_a_un_Producto: string;

  @Column({ type: 'boolean', nullable: true })
  Facturar_Sin_Existencias: boolean;

  @Column({ nullable: true })
  Personalizado1: string;

  @Column({ nullable: true })
  Personalizado2: string;

  @Column({ nullable: true })
  Personalizado3: string;

  @Column({ nullable: true })
  Personalizado4: string;

  @Column({ nullable: true })
  Personalizado5: string;

  @Column({ nullable: true })
  Personalizado6: string;

  @Column({ nullable: true })
  Personalizado7: string;

  @Column({ nullable: true })
  Personalizado8: string;

  @Column({ nullable: true })
  Personalizado9: string;

  @Column({ nullable: true })
  Personalizado10: string;

  @Column({ nullable: true })
  Personalizado11: string;

  @Column({ nullable: true })
  Personalizado12: string;

  @Column({ nullable: true })
  Personalizado13: string;

  @Column({ nullable: true })
  Personalizado14: string;

  @Column({ nullable: true })
  Personalizado15: string;

  @Column({ nullable: true })
  IdInventario: string;

  @Column({ nullable: true })
  CódigoInventario: string;

  @Column({ nullable: true })
  CodigoInventario: string;

  @Column({ type: 'float', nullable: true })
  ExistenciaMáximaPermitida: number;

  @Column({ type: 'float', nullable: true })
  ExistenciaMínimaPermitida: number;

  @Column({ type: 'float', nullable: true })
  ExistenciaMinimaPermitida: number;

  @Column({ type: 'float', nullable: true })
  PuntoDeReorden: number;

  @Column({ nullable: true })
  UnidadDeMedida: string;

  @Column({ nullable: true })
  IdGrupoInventarioUno: string;

  @Column({ nullable: true })
  IdGrupoInventarioDos: string;

  @Column({ type: 'boolean', nullable: true })
  TieneSubProd: boolean;

  @Column({ nullable: true })
  PerteneceProd: string;

  @Column({ nullable: true })
  Grupo_Tres: string;

  @Column({ nullable: true })
  Grupo_Cuatro: string;

  @Column({ nullable: true })
  Grupo_Cinco: string;

  @Column({ nullable: true })
  Grupo_Seis: string;

  @Column({ nullable: true })
  Grupo_Siete: string;

  @Column({ nullable: true })
  Grupo_Ocho: string;

  @Column({ nullable: true })
  Grupo_Nueve: string;

  @Column({ nullable: true })
  Grupo_Diez: string;

  @Column({ type: 'float', nullable: true })
  Porcentaje_Impoconsumo: number;

  @Column({ type: 'float', nullable: true })
  Valor_Impoconsumo: number;

  @Column({ nullable: true })
  VersionCol: string;

  @Column({ nullable: true })
  Clasificacion: string;

  @Column({ type: 'float', nullable: true })
  Precio5: number;

  @Column({ type: 'float', nullable: true })
  Precio6: number;

  @Column({ type: 'float', nullable: true })
  Precio7: number;

  @Column({ type: 'float', nullable: true })
  Precio8: number;

  @Column({ type: 'float', nullable: true })
  Precio9: number;

  @Column({ type: 'float', nullable: true })
  Precio10: number;

  @Column({ type: 'float', nullable: true })
  Precio11: number;

  @Column({ type: 'float', nullable: true })
  Precio12: number;

  @Column({ type: 'float', nullable: true })
  Precio13: number;

  @Column({ type: 'float', nullable: true })
  Precio14: number;

  @Column({ type: 'float', nullable: true })
  Precio15: number;

  @Column({ type: 'float', nullable: true })
  Precio16: number;

  @Column({ type: 'float', nullable: true })
  Precio17: number;

  @Column({ type: 'float', nullable: true })
  Precio18: number;

  @Column({ type: 'float', nullable: true })
  Precio19: number;

  @Column({ type: 'float', nullable: true })
  Precio20: number;

  @Column({ type: 'float', nullable: true })
  Precio21: number;

  @Column({ type: 'float', nullable: true })
  Precio22: number;

  @Column({ type: 'float', nullable: true })
  Precio23: number;

  @Column({ type: 'float', nullable: true })
  Precio24: number;

  @Column({ type: 'float', nullable: true })
  Precio25: number;

  @Column({ type: 'float', nullable: true })
  Precio26: number;

  @Column({ type: 'float', nullable: true })
  Precio27: number;

  @Column({ type: 'float', nullable: true })
  Precio28: number;

  @Column({ type: 'float', nullable: true })
  Precio29: number;

  @Column({ type: 'float', nullable: true })
  Precio30: number;

  @Column({ nullable: true })
  Codigo_Grupo_Uno: string;

  @Column({ nullable: true })
  Descripcion_Grupo_Uno: string;

  @Column({ nullable: true })
  Codigo_Grupo_Dos: string;

  @Column({ nullable: true })
  Descripcion_Grupo_Dos: string;

  @Column({ nullable: true })
  Codigo_Grupo_Tres: string;

  @Column({ nullable: true })
  Descripcion_Grupo_Tres: string;

  @Column({ nullable: true })
  Codigo_Grupo_Cuatro: string;

  @Column({ nullable: true })
  Descripcion_Grupo_Cuatro: string;

  @Column({ nullable: true })
  Codigo_Grupo_Cinco: string;

  @Column({ nullable: true })
  Descripcion_Grupo_Cinco: string;

  @Column({ nullable: true })
  Codigo_Grupo_Seis: string;

  @Column({ nullable: true })
  Descripcion_Grupo_Seis: string;

  @Column({ nullable: true })
  Codigo_Grupo_Siete: string;

  @Column({ nullable: true })
  Descripcion_Grupo_Siete: string;

  @Column({ nullable: true })
  Codigo_Grupo_Ocho: string;

  @Column({ nullable: true })
  Descripcion_Grupo_Ocho: string;

  @Column({ nullable: true })
  Codigo_Grupo_Nueve: string;

  @Column({ nullable: true })
  Descripcion_Grupo_Nueve: string;

  @Column({ nullable: true })
  Codigo_Grupo_Diez: string;

  @Column({ nullable: true })
  Descripcion_Grupo_Diez: string;

  @Column({ type: 'float', nullable: true })
  porcArancel: number;

  @Column({ nullable: true })
  CodigoBarras: string;

  @Column({ nullable: true })
  Ubicación: string;

  @Column({ nullable: true })
  Ubicacion: string;
}

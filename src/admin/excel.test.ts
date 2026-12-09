import { strFromU8, unzipSync } from 'fflate';
import { describe, expect, it } from 'vitest';
import { crearXlsx, hojaXml, serieExcel } from './excel';

describe('exportación a Excel', () => {
  it('el DNI y las fórmulas van como texto; los números como números', () => {
    const xml = hojaXml([
      ['DNI', 'Nota'],
      ['01234567', 15.5],
      ['=1+1 <b>', 0],
    ]);
    expect(xml).toContain('<t xml:space="preserve">01234567</t>');
    expect(xml).toContain('<v>15.5</v>');
    expect(xml).toContain('=1+1 &lt;b&gt;');
    expect(xml).not.toContain('<f>');
  });
  it('ajusta el ancho de columna al contenido', () => {
    expect(hojaXml([['A', 'Un texto bastante largo']])).toContain('<col min="2" max="2" width="25" customWidth="1"/>');
  });
  it('fecha en serie de Excel (hora de Lima)', () => {
    expect(serieExcel(new Date('2026-12-09T05:00:00Z'))).toBe(46365);
  });
  it('genera un .xlsx con las partes necesarias', () => {
    const zip = unzipSync(crearXlsx([['Hola']], 'Notas'));
    expect(Object.keys(zip).sort()).toEqual(
      [
        '[Content_Types].xml',
        '_rels/.rels',
        'xl/_rels/workbook.xml.rels',
        'xl/styles.xml',
        'xl/workbook.xml',
        'xl/worksheets/sheet1.xml',
      ].sort(),
    );
    expect(strFromU8(zip['xl/workbook.xml']!)).toContain('name="Notas"');
  });
});

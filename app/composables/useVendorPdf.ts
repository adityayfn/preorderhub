import type { TDocumentDefinitions } from "pdfmake/interfaces"

export const useVendorPdf = () => {
  const generateVendorPdf = async (data: {
    productName: string
    status: string
    period: string
    totalOrder: number
    totalQty: number
    sizes: Record<string, number>
    colors: Record<string, number>
    orders: {
      invoiceNumber: string
      productTitle: string
      size: string
      color: string | null
      quantity: number
    }[]
  }) => {
    if (import.meta.server) return

    try {
      // Import dinamis untuk menghindari SSR error di Nuxt 4
      const pdfMakeModule = await import("pdfmake/build/pdfmake")
      const pdfFontsModule = await import("pdfmake/build/vfs_fonts")

      const pdfMake = pdfMakeModule.default
      const pdfFonts = pdfFontsModule.default

      // Assign vfs dengan aman menggunakan casting any
      // Assign vfs dengan aman menggunakan casting any ganda
      if (pdfFonts) {
        const fontsLib = (pdfFonts as any).pdfMake || pdfFonts
        if (fontsLib && fontsLib.vfs) {
          ;(pdfMake as any).vfs = fontsLib.vfs
        } else {
          ;(pdfMake as any).vfs = pdfFonts
        }
      }

      // Mapping data dengan tipe eksplisit
      const sizeRows = Object.entries(data.sizes).map(([size, qty]) => [
        { text: String(size) },
        { text: String(qty), alignment: "right" as const },
      ])

      const colorRows = Object.entries(data.colors).map(([color, qty]) => [
        { text: String(color) },
        { text: String(qty), alignment: "right" as const },
      ])

      const orderRows = data.orders.map((order) => [
        { text: String(order.invoiceNumber) },
        { text: String(order.productTitle) },
        { text: String(order.size) },
        { text: String(order.color || "-") },
        { text: String(order.quantity), alignment: "right" as const },
      ])

      const docDefinition: TDocumentDefinitions = {
        pageSize: "A4",
        pageOrientation: "portrait",
        pageMargins: [40, 50, 40, 50],

        content: [
          { text: "PREORDERHUB", style: "brand" },
          { text: "LAPORAN PRODUKSI", style: "title", margin: [0, 4, 0, 15] },
          {
            columns: [
              {
                width: "*",
                stack: [
                  { text: `Produk: ${data.productName}` },
                  { text: `Periode: ${data.period}` },
                  { text: `Status: ${data.status}` },
                ],
              },
            ],
            style: "meta",
          },
          { text: "RINGKASAN", style: "sectionTitle", margin: [0, 20, 0, 8] },
          {
            table: {
              widths: ["*", "*"],
              body: [
                [
                  { text: "Total Order", bold: true },
                  {
                    text: `${String(data.totalOrder)} order`,
                    alignment: "right",
                  },
                ],
                [
                  { text: "Total Qty", bold: true },
                  { text: `${data.totalQty} pcs`, alignment: "right" },
                ],
              ],
            },
            layout: "lightHorizontalLines",
          },
          { text: "UKURAN", style: "sectionTitle", margin: [0, 20, 0, 8] },
          {
            table: {
              widths: ["*", 80],
              body: [
                [
                  { text: "Size", bold: true },
                  { text: "Qty", bold: true, alignment: "right" },
                ],
                ...sizeRows,
              ],
            },
            layout: "lightHorizontalLines",
          },
          { text: "WARNA", style: "sectionTitle", margin: [0, 20, 0, 8] },
          {
            table: {
              widths: ["*", 80],
              body: [
                [
                  { text: "Color", bold: true },
                  { text: "Qty", bold: true, alignment: "right" },
                ],
                ...colorRows,
              ],
            },
            layout: "lightHorizontalLines",
          },
          {
            text: "DETAIL PESANAN",
            style: "sectionTitle",
            margin: [0, 25, 0, 8],
          },
          {
            table: {
              headerRows: 1,
              widths: ["auto", "*", 45, 70, 40],
              body: [
                [
                  { text: "Invoice", bold: true },
                  { text: "Produk", bold: true },
                  { text: "Size", bold: true },
                  { text: "Color", bold: true },
                  { text: "Qty", bold: true, alignment: "right" },
                ],
                ...orderRows,
              ],
            },
            layout: {
              fillColor: (rowIndex: number) =>
                rowIndex === 0 ? "#E2E8F0" : null,
              hLineColor: () => "#CBD5E1",
              vLineColor: () => "#CBD5E1",
              paddingLeft: () => 6,
              paddingRight: () => 6,
              paddingTop: () => 5,
              paddingBottom: () => 5,
            },
          },
        ],

        footer: (currentPage: number, pageCount: number) => ({
          columns: [
            { text: "PreorderHub", alignment: "left" },
            { text: `${currentPage} / ${pageCount}`, alignment: "right" },
          ],
          margin: [40, 10],
          fontSize: 8,
          color: "#64748B",
        }),

        styles: {
          brand: {
            fontSize: 10,
            bold: true,
            characterSpacing: 2,
            color: "#2563EB",
          },
          title: { fontSize: 18, bold: true, color: "#0F172A" },
          meta: { fontSize: 9, color: "#475569", lineHeight: 1.5 },
          sectionTitle: { fontSize: 11, bold: true, color: "#0F172A" },
        },

        defaultStyle: { fontSize: 9, color: "#334155" },

        info: {
          title: "Laporan Produksi PreorderHub",
          author: "PreorderHub",
          subject: "Laporan Produksi",
        },
      }

      pdfMake
        .createPdf(docDefinition)
        .download(`laporan-produksi-${Date.now()}.pdf`)
    } catch (error) {
      console.error("Gagal men-generate PDF:", error)
    }
  }

  return { generateVendorPdf }
}

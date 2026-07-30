import * as yup from "yup"

export const loginFormSchema = yup.object({
  email: yup
    .string()
    .email("Format email salah!")
    .required("Email wajib diisi"),
  password: yup
    .string()
    .min(4, "Password minimal 4 karakter")
    .required("Password wajib diisi"),
})

export const addCustomerSchema = yup.object({
  name: yup.string().min(4).required("Nama wajib diisi"),
  whatsapp: yup.string().min(10).required("Nomor wajib diisi"),
  email: yup
    .string()
    .email("Format email salah!")
    .required("Email wajib diisi"),
  password: yup
    .string()
    .min(4, "Password minimal 4 karakter")
    .required("Password wajib diisi"),
})

export const createProductSchema = yup.object({
  title: yup
    .string()
    .required("Judul produk wajib diisi")
    .min(3, "Minimal 3 karakter")
    .max(100, "Maksimal 100 karakter"),

  description: yup
    .string()
    .required("Deskripsi wajib diisi")
    .max(1000, "Deskripsi terlalu panjang"),

  price: yup
    .number()
    .typeError("Harga harus berupa angka")
    .required("Harga wajib diisi")
    .min(1000, "Harga minimal Rp1.000"),

  deadline: yup
    .date()
    .typeError("Tanggal tidak valid")
    .required("Deadline wajib diisi"),

  paymentMode: yup
    .string()
    .oneOf(
      ["FULL_PAYMENT", "DOWN_PAYMENT"],
      "Pilih metode pembayaran yang valid",
    )
    .required("Metode pembayaran wajib dipilih"),

  dpPercent: yup
    .number()
    .nullable()
    .transform((value, originalValue) => (originalValue === "" ? null : value))
    .when("paymentMode", {
      is: "DOWN_PAYMENT",
      then: (schema) =>
        schema
          .required("DP wajib diisi")
          .min(1, "Minimal 1%")
          .max(100, "Maksimal 100%"),
      otherwise: (schema) => schema.nullable(),
    }),

  bankName: yup.string().required("Nama bank wajib diisi"),

  bankAccount: yup.string().required("Nomor rekening wajib diisi"),

  bankOwner: yup.string().required("Nama pemilik rekening wajib diisi"),
})

export const updateProductSchema = yup.object({
  title: yup
    .string()
    .required("Judul produk wajib diisi")
    .min(3, "Minimal 3 karakter")
    .max(100, "Maksimal 100 karakter"),

  description: yup.string().nullable().max(1000, "Deskripsi terlalu panjang"),

  price: yup
    .number()
    .typeError("Harga harus berupa angka")
    .required("Harga wajib diisi")
    .min(1000, "Harga minimal Rp1.000"),

  deadline: yup
    .date()
    .typeError("Tanggal tidak valid")
    .required("Deadline wajib diisi"),

  paymentMode: yup.string().oneOf(["FULL_PAYMENT", "DOWN_PAYMENT"]).required(),

  dpPercent: yup
    .number()
    .nullable()
    .transform((value, originalValue) => (originalValue === "" ? null : value))
    .when("paymentMode", {
      is: "DOWN_PAYMENT",
      then: (schema) =>
        schema
          .required("DP wajib diisi")
          .min(1, "Minimal 1%")
          .max(100, "Maksimal 100%"),
      otherwise: (schema) => schema.nullable(),
    }),

  bankName: yup.string().required("Nama bank wajib diisi"),

  bankAccount: yup.string().required("Nomor rekening wajib diisi"),

  bankOwner: yup.string().required("Nama pemilik rekening wajib diisi"),

  image: yup.string().nullable(),

  status: yup
    .string()
    .oneOf(["ACTIVE", "CLOSED"])
    .required("Status wajib dipilih"),
})

export const nameSchema = yup.object({
  name: yup
    .string()
    .required("Nama wajib diisi")
    .min(3, "Nama minimal 3 karakter")
    .max(50, "Nama maksimal 50 karakter"),
})

export const passwordSchema = yup.object({
  password: yup
    .string()
    .required("Password baru wajib diisi")
    .min(4, "Password minimal 6 karakter"),

  confirmPassword: yup
    .string()
    .required("Konfirmasi password wajib diisi")
    // Menggunakan yup.ref() untuk merujuk ke field 'password'
    .oneOf([yup.ref("password")], "Konfirmasi password tidak cocok"),
})

export const uploadImage = async (file: File) => {
  const config = useRuntimeConfig()

  const formData = new FormData()
  formData.append("file", file)
  formData.append("upload_preset", config.public.cloudinaryUploadPreset as string)

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${config.public.cloudinaryCloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    },
  )

  if (!response.ok) {
    const bodyText = await response.text()
    throw new Error(
      `Failed upload image: ${response.status} ${response.statusText} ${bodyText}`,
    )
  }

  return await response.json()
}

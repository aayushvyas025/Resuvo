import ImageKit from "@imagekit/nodejs";

const imageUploader = new ImageKit({
  privateKey: process.env["IMAGE_KIT_PRIVATE_KEY"],
});

export default imageUploader; 

import { endpoints, languages } from "../../constants/endpoints";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const englishName = String(formData.get("productNameEnglish") ?? "").trim();
    const englishDescription = String(
      formData.get("descriptionEnglish") ?? ""
    ).trim();
    const nepaliName = String(formData.get("productNameNepali") ?? "").trim();
    const nepaliDescription = String(
      formData.get("descriptionNepali") ?? ""
    ).trim();
    const translations = [
      {
        languageId: languages.english,
        name: englishName,
        description: englishDescription,
      },
    ];

    if (nepaliName && nepaliDescription) {
      translations.push({
        languageId: languages.nepali,
        name: nepaliName,
        description: nepaliDescription,
      });
    }

    const rawTotalQuantity = Number(formData.get("price"));
    const postData = {
      translations,
      totalQuantity: Number.isFinite(rawTotalQuantity) ? rawTotalQuantity : 0,
      availability: formData.get("availability"),
      category: formData.get("category"),
    };
    console.log(JSON.stringify(postData));
    const response = await fetch(endpoints.AddProduct, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postData),
      credentials: "include",
    });

    const contentType = response.headers.get("content-type") || "";
    const responseBody = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    console.log("Status:", response.status, response.statusText);
    console.log("Response body:", responseBody);

    if (response.ok) {
      console.log("Success");
      navigate("/product");
    } else {
      console.log("Failed");
    }
  };
  return (
    <div className="min-h-screen w-full p-4 sm:p-6 lg:p-8">
      <div className="mx-auto w-full max-w-6xl">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-[#d8e1e4] bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-4 text-lg font-semibold text-[#3f5f66]">
                Product Information (English)
              </h2>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="productNameEnglish"
                    className="mb-1 block text-sm font-medium text-[#3f5f66]"
                  >
                    Product Name <span className="text-[#b14632]">*</span>
                  </label>
                  <input
                    id="productNameEnglish"
                    name="productNameEnglish"
                    type="text"
                    required
                    placeholder="Enter product name"
                    className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none transition-colors focus:border-[#6A9DA6]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="descriptionEnglish"
                    className="mb-1 block text-sm font-medium text-[#3f5f66]"
                  >
                    Description <span className="text-[#b14632]">*</span>
                  </label>
                  <textarea
                    id="descriptionEnglish"
                    name="descriptionEnglish"
                    required
                    rows={5}
                    placeholder="Enter product description"
                    className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none transition-colors focus:border-[#6A9DA6]"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[#d8e1e4] bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-4 text-lg font-semibold text-[#3f5f66]">
                Product Information (Nepali)
              </h2>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="productNameNepali"
                    className="mb-1 block text-sm font-medium text-[#3f5f66]"
                  >
                    Product Name (Nepali)
                  </label>
                  <input
                    id="productNameNepali"
                    name="productNameNepali"
                    type="text"
                    placeholder="उत्पादन नाम लेख्नुहोस्"
                    className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none transition-colors focus:border-[#6A9DA6]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="descriptionNepali"
                    className="mb-1 block text-sm font-medium text-[#3f5f66]"
                  >
                    Description (Nepali)
                  </label>
                  <textarea
                    id="descriptionNepali"
                    name="descriptionNepali"
                    rows={5}
                    placeholder="उत्पादन विवरण लेख्नुहोस्"
                    className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none transition-colors focus:border-[#6A9DA6]"
                  />
                </div>
              </div>
            </section>
          </div>

          <section className="rounded-2xl border border-[#d8e1e4] bg-white p-5 shadow-sm sm:p-6">
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label
                  htmlFor="price"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Price <span className="text-[#b14632]">*</span>
                </label>
                <input
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  placeholder="Enter price"
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none transition-colors focus:border-[#6A9DA6]"
                />
              </div>

              <div>
                <label
                  htmlFor="availability"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Availability
                </label>
                <select
                  id="availability"
                  name="availability"
                  defaultValue="Available"
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none transition-colors focus:border-[#6A9DA6]"
                >
                  <option value="Available">Available</option>
                  <option value="Out of Stock">Out of Stock</option>
                  <option value="Temporarily Unavailable">
                    Temporarily Unavailable
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Categories
                </label>
                <select
                  id="category"
                  name="category"
                  defaultValue=""
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none transition-colors focus:border-[#6A9DA6]"
                >
                  <option value="" disabled>
                    Select category
                  </option>
                  <option value="Food">Food</option>
                  <option value="Drinks">Drinks</option>
                  <option value="Desserts">Desserts</option>
                  <option value="Specials">Specials</option>
                </select>
              </div>
            </div>
          </section>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="rounded-xl border border-[#c8d9dd] bg-white px-4 py-2 text-sm font-medium text-[#3f5f66] transition-colors hover:bg-[#eef4f5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#6A9DA6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5b8b93]"
            >
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

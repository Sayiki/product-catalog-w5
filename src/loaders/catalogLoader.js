import catalogData from '../data/catalogData.json';

export async function catalogLoader({ request }) {
  const data = await Promise.resolve(catalogData);
  const { searchParams } = new URL(request.url);

  const categoryId = searchParams.get('category') || '';
  const subCategoryId = searchParams.get('subcategory') || '';
  const brandId = searchParams.get('brand') || '';

  const categoryById = new Map(data.categories.map((c) => [c.id, c]));
  const subCategoryById = new Map(data.subCategories.map((s) => [s.id, s]));
  const brandById = new Map(data.brands.map((b) => [b.id, b]));

  const selectedCategory = categoryById.get(categoryId) || null;

  const subCategories = selectedCategory
    ? data.subCategories.filter((s) => s.categoryId === selectedCategory.id)
    : [];

  const selectedSubCategory =
    subCategories.find((s) => s.id === subCategoryId) || null;

  const brands = selectedSubCategory
    ? data.brands.filter((b) => b.subCategoryId === selectedSubCategory.id)
    : [];

  const selectedBrand = brands.find((b) => b.id === brandId) || null;

  const enrichedProducts = data.products.map((product) => {
    const brand = brandById.get(product.brandId);
    const subCategory = brand ? subCategoryById.get(brand.subCategoryId) : null;
    const category = subCategory ? categoryById.get(subCategory.categoryId) : null;

    return {
      ...product,
      brandId: brand?.id || '',
      brandName: brand?.name || 'Unknown',
      subCategoryId: subCategory?.id || '',
      subCategoryName: subCategory?.name || 'Unknown',
      categoryId: category?.id || '',
      categoryName: category?.name || 'Unknown',
    };
  });

  const products = enrichedProducts.filter((product) => {
    if (selectedCategory && product.categoryId !== selectedCategory.id) {
      return false;
    }
    if (selectedSubCategory && product.subCategoryId !== selectedSubCategory.id) {
      return false;
    }
    if (selectedBrand && product.brandId !== selectedBrand.id) {
      return false;
    }
    return true;
  });

  const breadcrumb = [{ label: 'All Products', params: {} }];

  if (selectedCategory) {
    breadcrumb.push({
      label: selectedCategory.name,
      params: { category: selectedCategory.id },
    });
  }

  if (selectedSubCategory) {
    breadcrumb.push({
      label: selectedSubCategory.name,
      params: {
        category: selectedCategory.id,
        subcategory: selectedSubCategory.id,
      },
    });
  }

  if (selectedBrand) {
    breadcrumb.push({
      label: selectedBrand.name,
      params: {
        category: selectedCategory.id,
        subcategory: selectedSubCategory.id,
        brand: selectedBrand.id,
      },
    });
  }

  return {
    categories: data.categories,
    subCategories,
    brands,
    products,
    totalProductsCount: data.products.length,
    selected: {
      category: selectedCategory?.id || '',
      subcategory: selectedSubCategory?.id || '',
      brand: selectedBrand?.id || '',
    },
    breadcrumb,
  };
}

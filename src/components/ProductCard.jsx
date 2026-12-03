import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/products';
import { imageFor } from '../data/imagery';

export default function ProductCard({ product, heading: Heading = 'h2', index = 0 }) {
  const category = CATEGORIES.find(item => item.id === product.category);
  const { type, colors, sizes, sizeGroups } = product.variants;
  const availableSizes = sizes ?? sizeGroups?.flatMap(group => group.sizes);
  const variantLabel = colors
    ? `${colors.length} colores`
    : availableSizes && `Tallas ${availableSizes[0]}–${availableSizes.at(-1)}`;

  return (
    <Link className="product-tile" to={`/producto/${product.slug}`} style={{ '--card-index': index }}>
      <div className="tile-photo">
        <img src={imageFor(product.slug)} alt="" width="880" height="660" loading={index > 2 ? 'lazy' : 'eager'} />
      </div>
      <div className="tile-body">
        <p className="eyebrow">{category.label}</p>
        <Heading>{product.name}</Heading>
        <p className="tile-description">{product.description}</p>
        {variantLabel && (
          <div className="tile-variants">
            {type === 'color' && (
              <span className="mini-swatches" aria-hidden="true">
                {colors.slice(0, 5).map(color => <i key={color.name} style={{ background: color.hex }} />)}
              </span>
            )}
            <span>{variantLabel}</span>
          </div>
        )}
        <span className="tile-action">Ver producto <i className="chevron" aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

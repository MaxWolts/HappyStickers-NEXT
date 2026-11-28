'use client'

import { useState } from 'react'
import {
  CATALOG_ID,
  CATALOG_TITLE_ID,
} from '@components/CatalogLink/CatalogLink'
import Item from '@components/Item/Item'
import Searcher from '@components/Searcher/Searcher'
import FlipGrid from '@components/motion/FlipGrid'
import Reveal from '@components/motion/Reveal'
import { pluralizeStickers } from '@lib/pluralize'
import styles from './styles.module.css'

type SortOrder = 'catalog' | 'name'

const CARD_IMAGE_SIZES =
  '(min-width: 1100px) 22vw, (min-width: 720px) 30vw, 45vw'

type ItemsProps = {
  items: TItem[]
}

const filterItemsByName = (items: TItem[], searchText: string) => {
  const normalizedSearch = searchText.trim().toLowerCase()
  if (!normalizedSearch) {
    return items
  }
  return items.filter((item) =>
    item.name.toLowerCase().includes(normalizedSearch),
  )
}

const sortItems = (items: TItem[], sortOrder: SortOrder) => {
  if (sortOrder === 'name') {
    return items.toSorted((first, second) =>
      first.name.localeCompare(second.name, 'es'),
    )
  }
  return items
}

const Items = ({ items }: ItemsProps) => {
  const [searchText, setSearchText] = useState<string>('')
  const [sortOrder, setSortOrder] = useState<SortOrder>('catalog')
  const visibleItems = sortItems(
    filterItemsByName(items, searchText),
    sortOrder,
  )

  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSortOrder(event.target.value as SortOrder)
  }

  return (
    <section
      id={CATALOG_ID}
      className={styles.catalog}
      aria-labelledby={CATALOG_TITLE_ID}
    >
      <div className={styles.heading}>
        <h2 id={CATALOG_TITLE_ID} className={styles.title} tabIndex={-1}>
          Catálogo
        </h2>
        <p className={styles.resultCount} aria-live="polite">
          {pluralizeStickers(visibleItems.length)}
        </p>
      </div>

      <div className={styles.toolbar}>
        <Searcher value={searchText} onSearchChange={setSearchText} />
        <div className={styles.sortField}>
          <label htmlFor="sticker-sort" className={styles.sortLabel}>
            Ordenar por
          </label>
          <select
            id="sticker-sort"
            className={styles.sortSelect}
            value={sortOrder}
            onChange={handleSortChange}
          >
            <option value="catalog">Orden del catálogo</option>
            <option value="name">Nombre (A-Z)</option>
          </select>
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <p className={styles.empty}>
          Ningún sticker coincide con «{searchText.trim()}». Prueba con otro
          nombre.
        </p>
      ) : null}

      <Reveal>
        <FlipGrid
          layoutKey={`${searchText}|${sortOrder}`}
          className={styles.grid}
        >
          {visibleItems.map((item) => (
            <Item key={item.id} item={item} imageSizes={CARD_IMAGE_SIZES} />
          ))}
        </FlipGrid>
      </Reveal>
    </section>
  )
}

export default Items

import Image from 'next/image'
import Link from 'next/link'
import CatalogLink from '@components/CatalogLink/CatalogLink'
import { AiOutlineTwitter, AiFillGithub, AiFillLinkedin } from 'react-icons/ai'
import CutoutLetters from '@components/CutoutLetters/CutoutLetters'
import MemeButton from '@components/Footer/MemeButton'
import profilePic from '@images/footer.png'
import styles from './styles.module.css'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.redPanel}></div>
        <div className={styles.slash}></div>
        <div className={styles.halftone}></div>
      </div>

      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.brand}>
            <p className={styles.logo}>
              <CutoutLetters text="HappyStickers" />
            </p>
            <p className={styles.tagline}>
              Hecho con <strong>amor</strong>, <strong>café</strong> y... un
              poco de <strong>NEXT</strong> que me encontré.
            </p>
          </div>

          <nav className={styles.nav} aria-label="Pie de página">
            <h2 className={styles.visuallyHidden}>Tienda</h2>
            <ul className={styles.navList}>
              <li className={styles.navItem}>
                <CatalogLink className={styles.navLink}>Catálogo</CatalogLink>
              </li>
              <li className={styles.navItem}>
                <Link href="/about" className={styles.navLink}>
                  Nosotros
                </Link>
              </li>
              <li className={styles.navItem}>
                <Link href="/carrito" className={styles.navLink}>
                  Carrito
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className={styles.right}>
          <div className={styles.social}>
            <h2 className={styles.visuallyHidden}>Redes</h2>
            <p className={styles.note}>
              Si quieres ver más cositas que hago o contactar conmigo, puedes
              hacerlo por cualquiera de mis redes.
            </p>
            <ul className={styles.socialList}>
              <li>
                <a
                  href="https://twitter.com/max_wolts"
                  className={styles.tile}
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                >
                  <AiOutlineTwitter
                    className={styles.tileIcon}
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/MaxWolts"
                  className={styles.tile}
                  rel="noopener noreferrer"
                  aria-label="Github"
                >
                  <AiFillGithub
                    className={styles.tileIcon}
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/maxwolts/"
                  className={styles.tile}
                  rel="noopener noreferrer"
                  aria-label="Linkedin"
                >
                  <AiFillLinkedin
                    className={styles.tileIcon}
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
            <MemeButton />
          </div>
          <Image
            className={styles.image}
            src={profilePic}
            alt=""
            sizes="16rem"
          />
        </div>

        <p className={styles.bottom}>
          <span>© {year} HappyStickers</span>
          <span>Diseño y código por Max Wolts</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer

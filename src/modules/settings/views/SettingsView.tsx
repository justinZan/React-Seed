import { Button, Card, Col, Radio, Row, Segmented, Tag } from 'antd'
import { useTranslation } from 'react-i18next'

import { PermissionGuard } from '@/components/PermissionGuard'
import { PERMISSIONS } from '@/constants/permission'
import { SUPPORT_LOCALES, type SupportLocale } from '@/locales'
import { useAppStore } from '@/stores/app'
import { THEMES, useThemeStore } from '@/stores/theme'

import './SettingsView.scss'

export default function SettingsView() {
  const { t } = useTranslation()
  const locale = useAppStore((state) => state.locale)
  const setLocale = useAppStore((state) => state.setLocale)
  const theme = useThemeStore((state) => state.theme)
  const setTheme = useThemeStore((state) => state.setTheme)

  return (
    <section className="settings">
      <div className="section-header">
        <h1>{t('settings.title')}</h1>
        <p>{t('settings.subtitle')}</p>
      </div>

      <Row gutter={16}>
        <Col xs={24} md={12}>
          <Card className="settings-card" title={t('common.language')} variant="outlined">
            <Radio.Group
              buttonStyle="solid"
              onChange={(event) => setLocale(event.target.value as SupportLocale)}
              optionType="button"
              options={SUPPORT_LOCALES.map((item) => ({ label: item, value: item }))}
              value={locale}
            />
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card className="settings-card" title={t('common.theme')} variant="outlined">
            <Segmented
              onChange={(value) => setTheme(value)}
              options={THEMES.map((item) => ({ label: t(`common.${item}`), value: item }))}
              value={theme}
            />
          </Card>
        </Col>
      </Row>

      <Card className="settings-card" title={t('settings.preview')} variant="outlined">
        <div className="preview">
          <PermissionGuard permission={PERMISSIONS.settingsUpdate}>
            <Button type="primary">{t('settings.primaryButton')}</Button>
          </PermissionGuard>
          <Button>{t('settings.defaultButton')}</Button>
          <Tag color="success">Zustand</Tag>
          <Tag color="blue">react-i18next</Tag>
        </div>
      </Card>
    </section>
  )
}

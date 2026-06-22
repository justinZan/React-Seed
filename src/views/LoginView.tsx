import { LockOutlined, UserOutlined } from '@ant-design/icons'
import { Button, Form, Input } from 'antd'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useSearchParams } from 'react-router-dom'

import { DEFAULT_AUTHENTICATED_ROUTE } from '@/constants/route'
import { useAuthStore } from '@/stores/auth'
import type { LoginCredentials } from '@/types/auth'

import './LoginView.scss'

export default function LoginView() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const login = useAuthStore((state) => state.login)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(values: LoginCredentials) {
    setIsSubmitting(true)

    try {
      await login(values)

      const redirect = searchParams.get('redirect')
      void navigate(redirect || '/', {
        replace: true,
        state: { routeName: DEFAULT_AUTHENTICATED_ROUTE }
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-copy">
          <p>{t('auth.eyebrow')}</p>
          <h1>{t('auth.title')}</h1>
          <span>{t('auth.subtitle')}</span>
        </div>

        <Form
          className="login-form"
          initialValues={{ password: 'admin123', username: 'admin' }}
          onFinish={(values: LoginCredentials) => {
            void handleSubmit(values)
          }}
        >
          <Form.Item name="username" rules={[{ required: true, message: t('auth.username') }]}>
            <Input prefix={<UserOutlined />} placeholder={t('auth.username')} />
          </Form.Item>

          <Form.Item name="password" rules={[{ required: true, message: t('auth.password') }]}>
            <Input.Password prefix={<LockOutlined />} placeholder={t('auth.password')} />
          </Form.Item>

          <Button block htmlType="submit" loading={isSubmitting} type="primary">
            {t('auth.login')}
          </Button>
        </Form>
      </section>
    </main>
  )
}

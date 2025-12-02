import React from 'react';
import { Result, Button } from 'antd';
import Link from 'next/link';

export default function Custom500() {
  return (
    <Result
      status="500"
      title="500"
      subTitle="Sorry, something went wrong on our end."
      extra={
        <Link href="/">
          <Button type="primary">Back Home</Button>
        </Link>
      }
    />
  );
}
import { Button } from "@app/ui/Button";
import { Table } from "@app/ui/Table";
import { IHeader } from "@app/ui/Table/components/TableHeader/TableHeader.types";
import { FC } from "react";

export const TableComponent: FC = () => {
  const HEADER: IHeader[][] = [
    [
      { title: "Name", align: "left", rowSpan: 3 },
      { title: "Age", rowSpan: 3 },
      { title: "City", align: "left", rowSpan: 3 },
      { title: "Compensation", colSpan: 3 },
    ],
    [
      { title: "Salary", align: "left", rowSpan: 2 },
      { title: "Bonus", colSpan: 2 },
    ],
    [
      { title: "Base Salary", align: "right" },
      { title: "Additional", align: "left" },
    ],
  ];

  const CONTENT = [
    [
      <Button key="button">Button</Button>,
      <Button key="button">Button</Button>,
      <Button key="button">Button</Button>,
      <Button key="button">Button</Button>,
      <Button key="button">Button</Button>,
      <Button key="button">Button</Button>,
    ],
    ["Peter", 30, "Saint Petersburg", "$1,875", "$375", "$375"],
    ["Anna", 22, "Kazan", "$1,188", "$188", "$188"],
    ["Maria", 28, "Novosibirsk", "$1,750", "$313", "$313"],
    ["Alexander", 35, "Yekaterinburg", "$2,750", "$500", "$500"],
    ["Catherine", 24, "Nizhny Novgorod", "$1,125", "$125", "$125"],
    ["Dmitry", 31, "Samara", "$2,250", "$438", "$438"],
    ["Anastasia", 27, "Krasnodar", "$1,625", "$250", "$250"],
    ["Michael", 29, "Voronezh", "$2,000", "$375", "$375"],
    ["Olga", 26, "Ufa", "$1,063", "$125", "$125"],
    ["Sergey", 33, "Krasnoyarsk", "$1,375", "$188", "$188"],
    ["Natalia", 23, "Perm", "$813", "$63", "$63"],
    ["Artem", 21, "Volgograd", "$500", "$63", "$63"],
    ["Victoria", 32, "Rostov-on-Don", "$1,813", "$313", "$313"],
    ["Maxim", 34, "Chelyabinsk", "$3,125", "$625", "$625"],
    ["Egor", 28, "Moscow", "$1,688", "$250", "$250"],
    ["Alina", 25, "Saint Petersburg", "$1,438", "$188", "$188"],
    ["Roman", 37, "Kazan", "$3,500", "$750", "$750"],
    ["Polina", 29, "Sochi", "$1,563", "$250", "$250"],
    ["Kirill", 26, "Tyumen", "$1,938", "$313", "$313"],
    ["Daria", 31, "Omsk", "$1,813", "$313", "$313"],
    ["Nikita", 24, "Tomsk", "$1,313", "$188", "$188"],
    ["Sophia", 27, "Irkutsk", "$1,125", "$125", "$125"],
    ["Andrew", 36, "Yaroslavl", "$2,875", "$563", "$563"],
    ["Elena", 30, "Tula", "$2,188", "$375", "$375"],
    ["Vladimir", 42, "Moscow", "$4,375", "$875", "$875"],
    ["Ksenia", 23, "Belgorod", "$750", "$63", "$63"],
    ["Timur", 28, "Saratov", "$1,750", "$313", "$313"],
    ["Irina", 34, "Kaliningrad", "$2,375", "$438", "$438"],
    ["Pavel", 39, "Vladivostok", "$3,000", "$625", "$625"],
  ];

  return <Table header={HEADER} content={CONTENT} />;
};

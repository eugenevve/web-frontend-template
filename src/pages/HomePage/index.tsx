import { PageWrapper } from "@app/components/PageWrapper";
import { Alert } from "@app/ui/Alert";
import { AlertStatus } from "@app/ui/Alert/Alert.types";
import { AlertDialog } from "@app/ui/AlertDialog";
import { Badge } from "@app/ui/Badge";
import { BadgeKind } from "@app/ui/Badge/Badge.types";
import { Button } from "@app/ui/Button";
import { ButtonKind } from "@app/ui/ButtonContainer/ButtonContainer.types";
import { Calendar } from "@app/ui/Calendar";
import { Checkbox } from "@app/ui/Checkbox";
import { IconButton } from "@app/ui/IconButton";
import { ChevronIcon } from "@app/ui/Icons";
import { Input } from "@app/ui/Input";
import { InputOtp } from "@app/ui/InputOtp";
import { Line } from "@app/ui/Line";
import { Loader } from "@app/ui/Loader";
import { Modal } from "@app/ui/Modal";
import { NoData } from "@app/ui/NoData";
import { Pagination } from "@app/ui/Pagination";
import { Radio } from "@app/ui/Radio";
import { Select } from "@app/ui/Select";
import { Slider } from "@app/ui/Slider";
import { Switch } from "@app/ui/Switch";
import { Tabs } from "@app/ui/Tabs";
import { Textarea } from "@app/ui/Textarea";
import { Tooltip } from "@app/ui/Tooltip";
import { TooltipPlacement } from "@app/ui/Tooltip/Tooltip.types";
import { FC, useState } from "react";

import styles from "./HomePage.module.css";

const CITIES = [
  { value: "ny", label: "New York" },
  { value: "la", label: "Los Angeles" },
  { value: "chi", label: "Chicago" },
  { value: "hou", label: "Houston" },
  { value: "phx", label: "Phoenix" },
  { value: "dal", label: "Dallas" },
  { value: "sf", label: "San Francisco" },
  { value: "sea", label: "Seattle" },
  { value: "mia", label: "Miami" },
  { value: "bos", label: "Boston" },
  { value: "den", label: "Denver" },
  { value: "atl", label: "Atlanta" },
  { value: "msn", label: "Madison" },
  { value: "austin", label: "Austin" },
  { value: "nash", label: "Nashville" },
  { value: "or", label: "Orlando" },
  { value: "lv", label: "Las Vegas" },
  { value: "sd", label: "San Diego" },
  { value: "min", label: "Minneapolis" },
  { value: "phl", label: "Philadelphia" },
  { value: "bal", label: "Baltimore" },
  { value: "clt", label: "Charlotte" },
  { value: "det", label: "Detroit" },
  { value: "stl", label: "St. Louis" },
  { value: "sac", label: "Sacramento" },
  { value: "oak", label: "Oakland" },
  { value: "tuc", label: "Tucson" },
];

const TABS = [
  { value: "tab1", label: "Tab 1" },
  { value: "tab2", label: "Tab 2" },
  { value: "tab3", label: "Tab 3", disabled: true },
  { value: "tab4", label: "Tab 4" },
  { value: "tab5", label: "Tab 5" },
  { value: "tab6", label: "Tab 6" },
  { value: "tab7", label: "Tab 7" },
  { value: "tab8", label: "Tab 8" },
  { value: "tab9", label: "Tab 9" },
  { value: "tab10", label: "Tab 10" },
];

export const HomePage: FC = () => {
  const DIGIT_TEL_REPLACEMENT = { _: /\d/ };
  const [date, setDate] = useState<string>("");
  const [otp, setOtp] = useState<string>("");
  const [isChecked, setIsChecked] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [city, setCity] = useState("ny");
  const [activeTab, setActiveTab] = useState("tab2");
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <PageWrapper>
      {/* Buttons */}
      <div className={styles.container}>
        <Button title="Click">Click me</Button>
        <Button kind={ButtonKind.SECONDARY} title="Click">
          Click me
        </Button>
        <Button title="Click" disabled>
          Click me
        </Button>
        <Button kind={ButtonKind.SECONDARY} title="Click" disabled>
          Click me
        </Button>
        <Button title="Click" isLoading>
          Click me
        </Button>
        <Button kind={ButtonKind.SECONDARY} title="Click" isLoading>
          Click me
        </Button>
      </div>
      <Line />
      {/* Buttons */}
      <div className={styles.container}>
        <Button title="Click">
          <ChevronIcon />
          Click me
        </Button>
        <Button kind={ButtonKind.SECONDARY} title="Click">
          Click me
          <ChevronIcon />
        </Button>
        <Button title="Click" disabled>
          <ChevronIcon />
          Click me
        </Button>
        <Button kind={ButtonKind.SECONDARY} title="Click" disabled>
          Click me
          <ChevronIcon />
        </Button>
        <Button title="Click" isLoading>
          <ChevronIcon />
          Click me
        </Button>
        <Button kind={ButtonKind.SECONDARY} title="Click" isLoading>
          Click me
          <ChevronIcon />
        </Button>
      </div>
      <Line />
      {/* Icon Buttons */}
      <div className={styles.container}>
        <IconButton title="Click">
          <ChevronIcon />
        </IconButton>
        <IconButton kind={ButtonKind.SECONDARY} title="Click">
          <ChevronIcon />
        </IconButton>
        <IconButton title="Click" disabled>
          <ChevronIcon />
        </IconButton>
        <IconButton kind={ButtonKind.SECONDARY} title="Click" disabled>
          <ChevronIcon />
        </IconButton>
        <IconButton title="Click" isLoading>
          <ChevronIcon />
        </IconButton>
        <IconButton kind={ButtonKind.SECONDARY} title="Click" isLoading>
          <ChevronIcon />
        </IconButton>
      </div>
      <Line />
      {/* Input */}
      <div className={styles.container}>
        <Input label="Enter text" placeholder="Enter text" />
        <Input label="Enter text" placeholder="Enter text" disabled />
        <Input label="Enter text" placeholder="Enter text" error="This field is required" />
        <Input label="Enter text" placeholder="Enter text" error="This field is required" disabled />
      </div>
      {/* Input */}
      <Line />
      <div className={styles.container}>
        <Input
          label="Enter text"
          placeholder="+1 ___-___-__-__"
          mask="+1 ___-___-__-__"
          replacement={DIGIT_TEL_REPLACEMENT}
        />
        <Input
          label="Enter text"
          placeholder="+1 ___-___-__-__"
          mask="+1 ___-___-__-__"
          replacement={DIGIT_TEL_REPLACEMENT}
          disabled
        />
        <Input
          label="Enter text"
          placeholder="+1 ___-___-__-__"
          mask="+1 ___-___-__-__"
          replacement={DIGIT_TEL_REPLACEMENT}
          error="This field is required"
        />
        <Input
          label="Enter text"
          placeholder="+1 ___-___-__-__"
          mask="+1 ___-___-__-__"
          replacement={DIGIT_TEL_REPLACEMENT}
          error="This field is required"
          disabled
        />
      </div>
      <Line />
      <div className={styles.container}>
        {/* OTP Input */}
        <InputOtp
          label="Code confirmation"
          name="otp"
          value={otp}
          onChange={(event) => setOtp(event.target.value)}
          length={6}
        />
        <InputOtp
          label="Code confirmation"
          name="otp"
          value={otp}
          onChange={(event) => setOtp(event.target.value)}
          length={6}
          disabled
        />
        <InputOtp
          label="Code confirmation"
          name="otp"
          value={otp}
          onChange={(event) => setOtp(event.target.value)}
          length={6}
          error="This field is required"
        />
        <InputOtp
          label="Code confirmation"
          name="otp"
          value={otp}
          onChange={(event) => setOtp(event.target.value)}
          length={6}
          error="This field is required"
          disabled
        />
      </div>
      {/* Textarea */}
      <div className={styles.container}>
        <Textarea label="Enter text" placeholder="Enter text" />
        <Textarea label="Enter text" placeholder="Enter text" disabled />
        <Textarea label="Enter text" placeholder="Enter text" error="This field is required" />
        <Textarea label="Enter text" placeholder="Enter text" error="This field is required" disabled />
      </div>
      {/* Calendar */}
      <div className={styles.container}>
        <Calendar
          label="Date of birth"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          min="2026-12-01"
          max="2026-12-31"
        />
        <Calendar
          label="Date of birth"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          disabled
          min="2026-12-01"
          max="2026-12-31"
        />
        <Calendar
          label="Date of birth"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          error="This field is required"
          min="2026-12-01"
          max="2026-12-31"
        />
        <Calendar
          label="Date of birth"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          error="This field is required"
          disabled
          min="2026-12-01"
          max="2026-12-31"
        />
      </div>
      {/* Checkbox */}
      <div className={styles.container}>
        <Checkbox label="Check me" checked={isChecked} onChange={() => setIsChecked(!isChecked)} />
        <Checkbox label="Check me" checked={isChecked} onChange={() => setIsChecked(!isChecked)} disabled />
        <Radio label="Select me" checked={isChecked} onChange={() => setIsChecked(!isChecked)} />
        <Radio label="Select me" checked={isChecked} onChange={() => setIsChecked(!isChecked)} disabled />
        <Switch label="Toggle me" checked={isChecked} onChange={() => setIsChecked(!isChecked)} />
        <Switch label="Toggle me" checked={isChecked} onChange={() => setIsChecked(!isChecked)} disabled />
        <Slider
          label="Volume"
          min={0}
          max={100}
          step={1}
          defaultValue={50}
          onChange={(event) => console.log(event.target.value)}
        />
        <Slider
          label="Volume"
          min={0}
          max={100}
          step={1}
          defaultValue={50}
          onChange={(event) => console.log(event.target.value)}
          disabled
        />
      </div>
      <Line />
      {/* Checkbox */}
      <div className={styles.container}>
        <Checkbox label="Check me" checked={isChecked} onChange={() => setIsChecked(!isChecked)} error />
        <Checkbox label="Check me" checked={isChecked} onChange={() => setIsChecked(!isChecked)} error disabled />
        <Radio label="Select me" checked={isChecked} onChange={() => setIsChecked(!isChecked)} error />
        <Radio label="Select me" checked={isChecked} onChange={() => setIsChecked(!isChecked)} error disabled />
        <Switch label="Toggle me" checked={isChecked} onChange={() => setIsChecked(!isChecked)} error />
        <Switch label="Toggle me" checked={isChecked} onChange={() => setIsChecked(!isChecked)} error disabled />
        <Slider
          label="Volume"
          min={0}
          max={100}
          step={1}
          defaultValue={50}
          onChange={(event) => console.log(event.target.value)}
          error
        />
        <Slider
          label="Volume"
          min={0}
          max={100}
          step={1}
          defaultValue={50}
          onChange={(event) => console.log(event.target.value)}
          disabled
          error
        />
      </div>
      <Line />
      {/* No Data */}
      <div className={styles.container}>
        <NoData />
        <NoData icon={<ChevronIcon />} title="No items found" />
      </div>
      <Line />
      {/* Loader */}
      <div className={styles.container}>
        <Loader />
        <Loader label="Loading data..." />
      </div>
      <Line />
      {/* Badge */}
      <div className={styles.container}>
        <Badge>Badge Primary</Badge>
        <Badge kind={BadgeKind.SECONDARY}>Badge Secondary</Badge>
        <Badge kind={BadgeKind.SUCCESS}>Badge Success</Badge>
        <Badge kind={BadgeKind.WARNING}>Badge Warning</Badge>
        <Badge kind={BadgeKind.ERROR}>Badge Error</Badge>
      </div>
      <div className={styles.container}>
        <Badge>
          <ChevronIcon />
          Badge Primary
        </Badge>
        <Badge kind={BadgeKind.SECONDARY}>
          <ChevronIcon />
          Badge Secondary
        </Badge>
        <Badge kind={BadgeKind.SUCCESS}>
          <ChevronIcon />
          Badge Success
        </Badge>
        <Badge kind={BadgeKind.WARNING}>
          <ChevronIcon />
          Badge Warning
        </Badge>
        <Badge kind={BadgeKind.ERROR}>
          <ChevronIcon />
          Badge Error
        </Badge>
      </div>
      <Line />
      {/* Modal */}
      <Button title="Click" onClick={() => setIsModalOpen(true)}>
        OpenModal
      </Button>
      {isModalOpen && (
        <Modal title="Example Modal" onClose={() => setIsModalOpen(false)}>
          <div>This is the content of the modal.</div>
        </Modal>
      )}
      <Button title="Click" onClick={() => setIsAlertOpen(true)}>
        OpenAlert
      </Button>
      {isAlertOpen && (
        <AlertDialog
          title="Example Alert"
          onAccept={() => setIsAlertOpen(false)}
          onCancel={() => setIsAlertOpen(false)}
        >
          <div>This is the content of the alert.</div>
        </AlertDialog>
      )}
      <Line />
      {/* Select */}
      <div className={styles.container}>
        <Select label="Select city" options={CITIES} value={city} onChange={(e) => setCity(e.target.value)} />
        <Select
          label="Select city"
          options={CITIES}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          disabled
        />
        <Select
          label="Select city"
          options={CITIES}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          error="Please select a city"
        />
        <Select
          label="Select city"
          options={CITIES}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          error="Please select a city"
          disabled
        />
      </div>
      <Line />
      {/* Tooltip */}
      <div className={styles.container}>
        <Tooltip content="This is a tooltip" placement={TooltipPlacement.TOP}>
          <button>Hover me top</button>
        </Tooltip>
        <Tooltip content="This is a tooltip" placement={TooltipPlacement.BOTTOM}>
          <button>Hover me bottom</button>
        </Tooltip>
        <Tooltip content="This is a tooltip" placement={TooltipPlacement.LEFT}>
          <button>Hover me left</button>
        </Tooltip>
        <Tooltip content="This is a tooltip" placement={TooltipPlacement.RIGHT}>
          <button>Hover me right</button>
        </Tooltip>
      </div>
      {/* Tabs */}
      <Tabs items={TABS} value={activeTab} onChange={setActiveTab} />
      <Tabs items={TABS} value={activeTab} onChange={setActiveTab} disabled />
      {/* Alert */}
      <div className={styles.container}>
        <Alert status={AlertStatus.SUCCESS} title="Success">
          This is a success alert.
        </Alert>
        <Alert status={AlertStatus.ERROR} title="Error">
          This is an error alert.
        </Alert>
        <Alert status={AlertStatus.WARNING} title="Warning">
          This is a warning alert.
        </Alert>
        <Alert status={AlertStatus.INFO} title="Info">
          This is an info alert.
        </Alert>
      </div>
      {/* Pagination */}
      <Pagination currentPage={currentPage} totalPages={100} onChange={setCurrentPage} />
    </PageWrapper>
  );
};
